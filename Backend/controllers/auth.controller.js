import User from "../models/user.model.js";
import { requestEmailOtp, verifyEmailOtp } from "../utils/emailOtp.js";
import slugify from "../utils/slug.util.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";


const createToken = (userId) => {
    const secret = process.env.JWT_SECRET_KEY || process.env.JWT_SECRET;
    if (!secret) {
        throw new Error("JWT_SECRET_KEY is not configured.");
    }

    return jwt.sign(
        { userId: userId },
        secret,
        { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
    );
}

const toUserResponse = (user) => ({
    id: user._id,
    name: user.name,
    email: user.email,
    slug: user.slug,
    businessName: user.businessName || '',
    businessDescription: user.businessDescription || '',
    brandTheme: user.brandTheme || 'default',
    brandAccent: user.brandAccent || '#000000',
    timezone: user.timezone,
    googleCalendarConnected: user.googleCalendarConnected || false,
    googleCalendarId: user.googleCalendarId || '',
    payoutDetails: user.payoutDetails || {},
    stripeConfigured: Boolean(process.env.STRIPE_SECRET_KEY),
});


export const registerUser = async (req, res) => {

    try {
        const { name, email, password, businessName, timezone, emailOtp } = req.body || {};
        if (typeof name !== "string" || !name.trim() || typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
            return res.status(400).json({ message: "Name, email, and password are required." });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const existingUser = await User.findOne({ email: normalizedEmail });

        if (existingUser) {
            return res.status(400).json({ message: "Email already exists." });
        }

        const otpVerificationResult = await verifyEmailOtp(normalizedEmail, 'registration', emailOtp);
        if (!otpVerificationResult.verified) {
            return res.status(400).json({ message: otpVerificationResult.reason || "Invalid or expired OTP." });
        }


        const baseslug = slugify(businessName || name, { lower: true, strict: true }) || `user-${Date.now()}`;
        let finalSlug = baseslug;
        let slugCounter = 1;
        while (await User.findOne({ slug: finalSlug })) {
            finalSlug = `${baseslug}-${slugCounter}`;
            slugCounter++;
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        // const requestOtpVerification = await requestEmailOtp(normalizedEmail, 'registration');
        // if( !requestOtpVerification.sent ){
        //     return res.status(400).json({ message: requestOtpVerification.reason || "Failed to send OTP." });
        // }

        // const otpVerificationResult = await verifyEmailOtp(normalizedEmail, 'registration', emailOtp);

        const newUser = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            slug: finalSlug,
            businessName: businessName || '',
            //businessDescription : businessDescription || '',
            timezone: timezone || 'Asia/Kolkata',
        });

        const token = createToken(newUser._id);

        res.status(201).json({
            message: "User registered successfully.",
            user: toUserResponse(newUser),
            token,
        });


    }
    catch (error) {
        console.error("Error in registerUser:", error);
        res.status(500).json({ message: "Internal server error." });
    }

}

export const requestRegistrationOtp = async (req, res) => {
    try {
        const { email } = req.body || {};
        if (typeof email !== "string" || !email.trim()) {
            return res.status(400).json({ message: "Email is required." });
        }
        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({ email: normalizedEmail });
        if (existingUser) {
            return res.status(400).json({ message: "Email already exists." });
        }

        const result = await requestEmailOtp(normalizedEmail, 'registration');
        res.status(200).json({ message: "OTP sent successfully.", ...result });

    } catch (error) {
        console.error("Error in requestRegistrationOtp:", error);
        res.status(500).json({ message: "Internal server error." });
    }
}

export const verifyRegistrationOtp = async (req, res) => {
    try {
        const { email, emailOtp } = req.body || {};
        if (typeof email !== "string" || !email.trim() || !emailOtp) {
            return res.status(400).json({ message: "Email and OTP are required." });
        }
        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({ email: normalizedEmail });
        if (existingUser) {
            return res.status(400).json({ message: "Email already exists." });
        }

        const otpVerificationResult = await verifyEmailOtp(
            normalizedEmail,
            'registration',
            emailOtp,
            { consume: false },
        );

        if (!otpVerificationResult.verified) {
            return res.status(400).json({ message: otpVerificationResult.reason || "Invalid or expired OTP." });
        }

        res.status(200).json({ message: "OTP verified successfully." });
    }
    catch (error) {
        console.error("Error in verifyRegistrationOtp:", error);
        res.status(500).json({ message: "Internal server error in auth controller." });
    }
}

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body || {};
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required." });
        }



        const normalizedEmail = email.trim().toLowerCase();

        const user = await User.findOne({ email: normalizedEmail }).select("+password");
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password." });
        }

        //Now if we have a user already in the system we will verify the password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: "Invalid email or password." });
        }

        return res.status(200).json({
            message: "Login successful.",
            token: createToken(user._id),
        });

    }
    catch (error) {
        console.error("Error in loginUser:", error);
        res.status(500).json({ message: "Internal server error." });
    }
}

export const getUserProfile = async (req, res) => {
    try {
        const userId = req.userId;
        const user = await User.findById(userId).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }

        res.status(200).json({ user: toUserResponse(user) });
    }
    catch (error) {
        console.error("Error in getUserProfile:", error);
        res.status(500).json({ message: "Internal server error." });
    }
}



