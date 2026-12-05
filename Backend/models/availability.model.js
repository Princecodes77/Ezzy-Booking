
import mongoose from "mongoose";

const timeSlotSchema = new mongoose.Schema(
    {
        startTime: {
            type: String,
            required: true,
            match: /^([01]\d|2[0-3]):[0-5]\d$/,
        },

        endTime: {
            type: String,
            required: true,
            match: /^([01]\d|2[0-3]):[0-5]\d$/,
        },
    },
    {
        _id: false,
    }
);

const weeklyScheduleSchema = new mongoose.Schema(
    {
        day: {
            type: String,
            enum: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
            ],
            required: true,
        },

        isOpen: {
            type: Boolean,
            default: true,
        },

        slots: {
            type: [timeSlotSchema],
            default: [],
        },
    },
    {
        _id: false,
    }
);

const exceptionSchema = new mongoose.Schema(
    {
        date: {
            type: String,
            required: true,
            match: /^\d{4}-\d{2}-\d{2}$/,
        },

        isClosed: {
            type: Boolean,
            default: false,
        },

        slots: {
            type: [timeSlotSchema],
            default: [],
        },
    },
    {
        _id: false,
    }
);

const availabilitySchema = new mongoose.Schema(
    {
        businessId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Business",
            required: true,
            unique: true,
        },

        timezone: {
            type: String,
            default: "Asia/Kolkata",
        },

        weeklySchedule: {
            type: [weeklyScheduleSchema],
            default: [],
        },

        exceptions: {
            type: [exceptionSchema],
            default: [],
        },
    },
    {
        timestamps: true,
    }
);

availabilitySchema.index(
    { businessId: 1 },
    { unique: true }
);

const Availability =
    mongoose.models.Availability ||
    mongoose.model("Availability", availabilitySchema);

export default Availability;
