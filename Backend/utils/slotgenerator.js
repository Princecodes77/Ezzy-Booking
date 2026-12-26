import mongoose from "mongoose";
import Availability from "../models/availability.model.js";
import Booking from "../models/booking.model.js";
import Business from "../models/business.model.js";
import Service from "../models/services.model.js";
import { getDayOfWeek, minutesToTime, timeToMinutes } from "./time.util.js";
import { timeOverlap } from "./overlap.js";

const DAY_NAMES = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
];

const formatDateString = (date) => {
    if (typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date.trim())) {
        return date.trim();
    }
    const parsed = date instanceof Date ? date : new Date(date);
    if (Number.isNaN(parsed.getTime())) {
        throw new Error(`Invalid date "${date}".`);
    }
    const year = parsed.getFullYear();
    const month = String(parsed.getMonth() + 1).padStart(2, "0");
    const day = String(parsed.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
};

const dateToMinutes = (dateObj) =>
    dateObj.getHours() * 60 + dateObj.getMinutes();

/**
 * Generates available booking slots for a given userId, serviceId, and date.
 */
export const generateSlots = async (userId, serviceId, date) => {
    if (!userId || !mongoose.Types.ObjectId.isValid(String(userId))) {
        throw new Error("Invalid userId.");
    }
    if (!serviceId || !mongoose.Types.ObjectId.isValid(String(serviceId))) {
        throw new Error("Invalid serviceId.");
    }

    const dateStr = formatDateString(date);

    const service = await Service.findById(serviceId);
    if (!service || !service.isActive) {
        throw new Error("Service not found or inactive.");
    }

    const business = await Business.findById(service.businessId);
    if (!business) {
        throw new Error("Parent business not found.");
    }
    if (business.ownerId.toString() !== userId.toString()) {
        throw new Error("You do not have permission to access this service.");
    }

    const availability = await Availability.findOne({ businessId: business._id });
    if (!availability) {
        return [];
    }

    const exception = availability.exceptions?.find((ex) => ex.date === dateStr);
    let windows = [];

    if (exception) {
        if (exception.isClosed) {
            return [];
        }
        windows = exception.slots || [];
    } else {
        const dayName = DAY_NAMES[getDayOfWeek(dateStr)];
        const daySchedule = availability.weeklySchedule?.find(
            (item) => item.day === dayName
        );
        if (!daySchedule || !daySchedule.isOpen) {
            return [];
        }
        windows = daySchedule.slots || [];
    }

    const dayStart = new Date(`${dateStr}T00:00:00.000`);
    const dayEnd = new Date(`${dateStr}T23:59:59.999`);

    const existingBookings = await Booking.find({
        businessId: business._id,
        status: { $in: ["pending", "confirmed"] },
        startTime: { $lt: dayEnd },
        endTime: { $gt: dayStart },
    }).select("startTime endTime");

    const bookedRanges = existingBookings.map((booking) => ({
        start: dateToMinutes(booking.startTime),
        end: dateToMinutes(booking.endTime),
    }));

    const serviceDuration = service.duration;
    const availableSlots = [];

    for (const window of windows) {
        const windowStart = timeToMinutes(window.startTime);
        const windowEnd = timeToMinutes(window.endTime);

        for (
            let slotStart = windowStart;
            slotStart + serviceDuration <= windowEnd;
            slotStart += serviceDuration
        ) {
            const slotEnd = slotStart + serviceDuration;

            const hasConflict = bookedRanges.some((booked) =>
                timeOverlap(slotStart, slotEnd, booked.start, booked.end)
            );

            if (!hasConflict) {
                availableSlots.push({
                    startTime: minutesToTime(slotStart),
                    endTime: minutesToTime(slotEnd),
                });
            }
        }
    }

    return availableSlots;
};
