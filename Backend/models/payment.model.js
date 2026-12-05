import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
    {
        bookingId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Booking",
            required: true,
            index: true,
        },

        customerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },

        amount: {
            type: Number,
            required: true,
            min: 0,
            validate: {
                validator: Number.isSafeInteger,
                message: "Amount must be an integer in paise",
            },
        },

        currency: {
            type: String,
            default: "inr",
            lowercase: true,
        },

        provider: {
            type: String,
            enum: ["stripe"],
            default: "stripe",
        },

        providerPaymentId: {
            type: String,
            default: undefined,
        },

        status: {
            type: String,
            enum: ["pending", "succeeded", "failed", "refunded"],
            default: "pending",
        },

        paymentMethod: {
            type: String,
            default: "",
        },

        paidAt: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    },
);

paymentSchema.index({ bookingId: 1, createdAt: -1 });

paymentSchema.index(
    { providerPaymentId: 1 },
    {
        unique: true,
        partialFilterExpression: {
            providerPaymentId: { $type: "string" },
        },
    },
);

const Payment =
    mongoose.models.Payment || mongoose.model("Payment", paymentSchema);

export default Payment;
