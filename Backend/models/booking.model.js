
import mongoose from "mongoose";

const serviceSnapshotSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },

        price: {
            type: Number,
            required: true,
            min: 0,
        },

        duration: {
            type: Number,
            required: true,
            min: 1,
        },

        currency: {
            type: String,
            default: "inr",
        },
    },
    {
        _id: false,
    }
);

const bookingSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },

        businessId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Business",
            required: true,
            index: true,
        },

        serviceId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Service",
            required: true,
            index: true,
        },

        customerName: {
            type: String,
            required: true,
            trim: true,
        },

        customerEmail: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
        },

        startTime: {
            type: Date,
            required: true,
        },

        endTime: {
            type: Date,
            required: true,
            validate: {
                validator: function (value) {
                    return value > this.startTime;
                },
                message: "End time must be after start time",
            },
        },

        serviceSnapshot: {
            type: serviceSnapshotSchema,
            required: true,
        },

        status: {
            type: String,
            enum: [
                "pending",
                "confirmed",
                "cancelled",
                "completed",
                "no_show",
            ],
            default: "pending",
        },

        paymentStatus: {
            type: String,
            enum: [
                "not_required",
                "pending",
                "paid",
                "failed",
                "refunded",
            ],
            default: "pending",
        },

        amount: {
            type: Number,
            required: true,
            min: 0,
        },

        platformFeeAmount: {
            type: Number,
            default: 0,
            min: 0,
        },

        providerPayoutAmount: {
            type: Number,
            default: 0,
            min: 0,
        },

        currency: {
            type: String,
            default: "inr",
            lowercase: true,
        },

        stripeSessionId: {
            type: String,
            default: undefined,
            index: true,
        },

        payoutStatus: {
            type: String,
            enum: [
                "not_required",
                "pending",
                "available",
                "withdrawn",
            ],
            default: "not_required",
        },

        googleEventId: {
            type: String,
            default: "",
        },

        notes: {
            type: String,
            default: "",
            trim: true,
        },

        isRescheduled: {
            type: Boolean,
            default: false,
        },

        rescheduleCount: {
            type: Number,
            default: 0,
            min: 0,
        },
    },
    {
        timestamps: true,
    }
);

// Useful for business calendar queries
bookingSchema.index({ businessId: 1, startTime: 1 });

// Useful for customer's booking history
bookingSchema.index({ userId: 1, createdAt: -1 });

const Booking =
    mongoose.models.Booking ||
    mongoose.model("Booking", bookingSchema);

export default Booking;
