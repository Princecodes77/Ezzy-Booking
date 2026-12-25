import express from "express";
import {
    createBusiness,
    getBusinessById,
    getMyBusinesses,
    updateBusiness,
} from "../controllers/business.controller.js";
import {
    createService,
    listServices,
} from "../controllers/service.controller.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// All business management routes require authentication
router.get("/", auth, getMyBusinesses);
router.post("/", auth, createBusiness);
router.get("/:id", auth, getBusinessById);
router.put("/:id", auth, updateBusiness);

// Nested business services routes
router.get("/:businessId/services", auth, listServices);
router.post("/:businessId/services", auth, createService);

export default router;
