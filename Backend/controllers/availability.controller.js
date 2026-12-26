import mongoose from "mongoose";
import Availability from "../models/availability.model.js";
import Business from "../models/business.model.js";
import { generateSlots } from "../utils/slotgenerator.js";

const getAuthenticatedUserId = (req) => req.userId || req.user?.id || null;

const isValidObjectId = (id) =>
    typeof id === "string" && mongoose.Types.ObjectId.isValid(id);

export const getAvailability = async (req, res) => {
    try {
        const businessId = req.params.businessId || req.query.businessId;
        if (!isValidObjectId(businessId)) {
            return res.status(400).json({ message: "Invalid business ID." });
        }

        const availability = await Availability.findOne({ businessId });
        if (!availability) {
            return res.status(404).json({ message: "Availability not found." });
        }

        return res.status(200).json({ availability });
    } catch (error) {
        console.error("Error fetching availability:", error);
        return res.status(500).json({ message: "Internal server error." });
    }
};

export const upsertAvailability = async (req, res) => {
    try {
        const userId = getAuthenticatedUserId(req);
        if (!userId) {
            return res.status(401).json({ message: "Authentication required." });
        }

        const businessId = req.params.businessId || req.body?.businessId;
        if (!isValidObjectId(businessId)) {
            return res.status(400).json({ message: "Invalid business ID." });
        }

        const business = await Business.findById(businessId);
        if (!business) {
            return res.status(404).json({ message: "Business not found." });
        }

        if (business.ownerId.toString() !== userId.toString()) {
            return res.status(403).json({
                message: "You do not have permission to manage this business.",
            });
        }

        const { timezone, weeklySchedule, exceptions } = req.body || {};
        const updateData = {};

        if (timezone !== undefined) updateData.timezone = timezone;
        if (weeklySchedule !== undefined) updateData.weeklySchedule = weeklySchedule;
        if (exceptions !== undefined) updateData.exceptions = exceptions;

        const availability = await Availability.findOneAndUpdate(
            { businessId: business._id },
            { $set: updateData, $setOnInsert: { businessId: business._id } },
            { new: true, upsert: true, runValidators: true }
        );

        return res.status(200).json({
            message: "Availability saved successfully.",
            availability,
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ message: error.message });
        }
        console.error("Error saving availability:", error);
        return res.status(500).json({ message: "Internal server error." });
    }
};

export const getAvailableSlots = async (req, res) => {
    try {
        const userId = getAuthenticatedUserId(req);
        if (!userId) {
            return res.status(401).json({ message: "Authentication required." });
        }

        const { serviceId, date } = req.query;
        if (!serviceId || !date) {
            return res
                .status(400)
                .json({ message: "serviceId and date are required." });
        }

        const slots = await generateSlots(userId, serviceId, date);
        return res.status(200).json({ slots, count: slots.length });
    } catch (error) {
        if (error.message.includes("permission")) {
            return res.status(403).json({ message: error.message });
        }
        if (error.message.includes("not found")) {
            return res.status(404).json({ message: error.message });
        }
        if (error.message.includes("Invalid")) {
            return res.status(400).json({ message: error.message });
        }
        console.error("Error generating slots:", error);
        return res.status(500).json({ message: "Internal server error." });
    }
};
