import bcrypt from "bcryptjs";
import crypto from "crypto";
import EmailOtp from "../models/Emailotp.js";
import {sendOtpNotification} from "./bookingnotification.util.js";


const OTP_EXPIRATION_TIME = 10; // minutes
const MAX_ATTEMPTS = 5; // Maximum number of attempts allowed


const normalizeEmail = (email = '') => {
    return typeof email === "string" ? email.trim().toLowerCase() : "";
}

const createCode = () => {
    const code = crypto.randomInt(100000, 1000000).toString(); // Generate a random 6-digit code
    return code;
}

export const requestEmailOtp = async (email, purpose) => {
    const normalizedEmail = normalizeEmail(email);
    if( !normalizedEmail || !purpose ) {
        return {
            sent: false,
            reason: "Email and purpose are required."
        }
    }

    const code = createCode();
    const codeHash = await bcrypt.hash(code, 10); // Hash the code for security
    const expiresAt = new Date(Date.now() + OTP_EXPIRATION_TIME * 60 * 1000); // Set expiration time


    await EmailOtp.deleteMany({ email: normalizedEmail, purpose }); // Remove any existing OTPs for the same email and purpose
    await EmailOtp.create({ email: normalizedEmail, purpose, codeHash, expiresAt });

    await sendOtpNotification({ email: normalizedEmail, code, purpose });

    return {
        sent: true,
        email: normalizedEmail,
        expiresInMinutes: OTP_EXPIRATION_TIME,
    }
};

export const verifyEmailOtp = async (email, purpose, code, { consume = true } = {}) => {
    const normalizedEmail = normalizeEmail(email);
    if( !normalizedEmail || !purpose || !code ) {
        return {
            verified: false,
            reason: "Email, purpose, and OTP are required.",
        };
    }

    const otp = await EmailOtp.findOne({
        email: normalizedEmail,
        purpose,
        consumedAt: null,
        expiresAt: { $gt: new Date() },
    }).sort({ createdAt: -1 });



    // if( !otp ) {
    //     throw new Error("Invalid OTP.");
    // }

    if( !otp ) {
        return{
            verified: false,
            reason: "Invalid or expired OTP."
        };
    }

    if( otp.attempts >= MAX_ATTEMPTS ) {
        return {
            verified: false,
            reason: "Maximum attempts exceeded. Please request a new OTP."
        };
    }

    const isMatch = await bcrypt.compare(String(code).trim(), otp.codeHash);
    if( !isMatch ) {

        otp.attempts += 1;
        await otp.save();
        return {
            verified: false,
            reason: "Invalid OTP. Here is the number of attempts left: " + (MAX_ATTEMPTS - otp.attempts),
        };
    }

    if (consume) {
        otp.consumedAt = new Date();
        await otp.save();
    }

    return {
        verified: true,
        email: normalizedEmail,
    }
}
