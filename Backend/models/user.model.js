import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            required: true,
            select: false,
        },

        slug: {
            type: String,
            trim: true,
            lowercase: true,
            unique: true,
            sparse: true,
        },

        businessName: {
            type: String,
            trim: true,
            default: "",
        },

        businessDescription: {
            type: String,
            trim: true,
            default: "",
        },

        brandTheme: {
            type: String,
            trim: true,
            default: "default",
        },

        brandAccent: {
            type: String,
            trim: true,
            default: "#000000",
        },

        timezone: {
            type: String,
            trim: true,
            default: "Asia/Kolkata",
        },

        googleCalendarConnected: {
            type: Boolean,
            default: false,
        },

        googleCalendarId: {
            type: String,
            trim: true,
            default: "",
        },

        payoutDetails: {
            type: mongoose.Schema.Types.Mixed,
            default: {},
        },

        role: {
            type: String,
            enum: ["customer", "business_owner", "admin"],
            default: "customer",
        },

        phone: {
            type: String,
            trim: true,
            default: "",
        },

        avatar: {
            type: String,
            default: "",
        },

        isEmailVerified: {
            type: Boolean,
            default: false,
        },

        isActive: {
            type: Boolean,
            default: true,
        },

    },
    {
        timestamps: true,
    },
);

const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;
