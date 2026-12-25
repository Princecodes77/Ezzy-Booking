import express from "express";
import {
    createService,
    deleteService,
    getPublicBusinessServices,
    getServiceById,
    listServices,
    toggleServiceStatus,
    updateService,
} from "../controllers/service.controller.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// Public routes (must be defined before /:id)
router.get("/public", getPublicBusinessServices);
router.get("/public/:slug", getPublicBusinessServices);

// Authenticated business-owner routes
router.get("/", auth, listServices);
router.post("/", auth, createService);

router.get("/:id", getServiceById);
router.put("/:id", auth, updateService);
router.patch("/:id/status", auth, toggleServiceStatus);
router.delete("/:id", auth, deleteService);

export default router;
