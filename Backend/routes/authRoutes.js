import express from "express";
import {
    getUserProfile,
    loginUser,
    registerUser,
    requestRegistrationOtp,
    verifyRegistrationOtp,
    updateBusinessProfile,
} from "../controllers/auth.controller.js";

import auth from "../middleware/auth.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/register/request-otp", requestRegistrationOtp);
router.post("/register/verify-otp", verifyRegistrationOtp);

router.post("/login", loginUser);
router.get("/me", auth, getUserProfile);

router.put("/profile", auth, updateBusinessProfile);

export default router;
