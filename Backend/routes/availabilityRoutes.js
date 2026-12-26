import express from "express";
import {
    getAvailability,
    getAvailableSlots,
    upsertAvailability,
} from "../controllers/availability.controller.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.get("/slots", auth, getAvailableSlots);
router.get("/:businessId", getAvailability);
router.put("/:businessId", auth, upsertAvailability);

export default router;
