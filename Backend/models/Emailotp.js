import mongoose from "mongoose";

const emailOtpSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
            index: true,
        },

        purpose: {
            type: String,
            required: true,
            enum: ["registration", "password_reset", "email_verification"],
        },

        codeHash: {
            type: String,
            required: true,
        },

        attempts: {
            type: Number,
            default: 0,
        },
        expiresAt: {
            type: Date,
            required: true,
        },

        consumedAt: {
            type: Date,
            default: null,
        }, 
    },
    { timestamps: true }
);

emailOtpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model("EmailOtp", emailOtpSchema);
