import mongoose from "mongoose";

const businessSchema = new mongoose.Schema(
    {
        ownerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },

        businessName: {
            type: String,
            required: true,
            trim: true,
        },

        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        businessDescription: {
            type: String,
            default: "",
            trim: true,
        },

        category: {
            type: String,
            required: true,
            trim: true,
        },

        logo: {
            type: String,
            default: "",
        },

        contactEmail: {
            type: String,
            lowercase: true,
            trim: true,
            default: "",
        },

        contactPhone: {
            type: String,
            trim: true,
            default: "",
        },

        businessAddress: {
            street: {
                type: String,
                default: "",
            },
            city: {
                type: String,
                default: "",
            },
            state: {
                type: String,
                default: "",
            },
            country: {
                type: String,
                default: "India",
            },
            postalCode: {
                type: String,
                default: "",
            },
        },

        timezone: {
            type: String,
            default: "Asia/Kolkata",
        },

        status: {
            type: String,
            enum: ["active", "inactive", "suspended"],
            default: "active",
        },
    },
    {
        timestamps: true,
    },
);

businessSchema.index({ slug: 1 }, { unique: true });
businessSchema.index({ ownerId: 1 });

const Business =
    mongoose.models.Business || mongoose.model("Business", businessSchema);

export default Business;
