import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
    {
        businessId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Business",
            required: true,
            index: true,
        },

        plan: {
            type: String,
            enum: ["free", "basic", "pro", "enterprise"],
            default: "free",
        },

        provider: {
            type: String,
            enum: ["stripe"],
            default: "stripe",
        },

        providerCustomerId: {
            type: String,
            default: "",
        },

        providerSubscriptionId: {
            type: String,
            default: undefined,
        },

        status: {
            type: String,
            enum: ["trialing", "active", "past_due", "cancelled"],
            default: "trialing",
        },

        currentPeriodStart: {
            type: Date,
            default: null,
        },

        currentPeriodEnd: {
            type: Date,
            default: null,
        },

        cancelAtPeriodEnd: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    },
);

subscriptionSchema.index(
    { providerSubscriptionId: 1 },
    {
        unique: true,
        partialFilterExpression: {
            providerSubscriptionId: { $type: "string" },
        },
    },
);

subscriptionSchema.index({ businessId: 1, status: 1 });

const Subscription =
    mongoose.models.Subscription ||
    mongoose.model("Subscription", subscriptionSchema);

export default Subscription;
