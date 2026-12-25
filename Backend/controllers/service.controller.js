import mongoose from "mongoose";
import Service from "../models/services.model.js";
import Business from "../models/business.model.js";
import Booking from "../models/booking.model.js";

const getAuthenticatedUserId = (req) => req.userId || req.user?.id || null;

const isValidObjectId = (id) =>
    typeof id === "string" && mongoose.Types.ObjectId.isValid(id);

/**
 * Resolves a business owned by the authenticated user.
 * If businessId is provided, verifies that it exists and belongs to userId.
 */
const resolveOwnedBusiness = async (userId, businessId) => {
    if (businessId !== undefined && businessId !== null && businessId !== "") {
        if (!isValidObjectId(String(businessId))) {
            return { errorStatus: 400, errorMessage: "Invalid business ID." };
        }

        const business = await Business.findById(businessId);
        if (!business) {
            return { errorStatus: 404, errorMessage: "Business not found." };
        }

        if (business.ownerId.toString() !== userId.toString()) {
            return {
                errorStatus: 403,
                errorMessage: "You do not have permission to manage this business.",
            };
        }

        return { business };
    }

    const business = await Business.findOne({ ownerId: userId });
    if (!business) {
        return {
            errorStatus: 404,
            errorMessage: "Business profile not found. Please create a business first.",
        };
    }

    return { business };
};

/**
 * Finds a service by ID and verifies the authenticated user owns its parent business.
 */
const findOwnedService = async (serviceId, userId) => {
    if (!isValidObjectId(serviceId)) {
        return { errorStatus: 400, errorMessage: "Invalid service ID." };
    }

    const service = await Service.findById(serviceId);
    if (!service) {
        return { errorStatus: 404, errorMessage: "Service not found." };
    }

    const business = await Business.findById(service.businessId);
    if (!business) {
        return { errorStatus: 404, errorMessage: "Parent business not found." };
    }

    if (business.ownerId.toString() !== userId.toString()) {
        return {
            errorStatus: 403,
            errorMessage: "You do not have permission to manage this service.",
        };
    }

    return { service, business };
};

export const createService = async (req, res) => {
    try {
        const userId = getAuthenticatedUserId(req);
        
        if (!userId) {
            return res.status(401).json({ message: "Authentication required." });
        }

        const businessId = req.params.businessId || req.body?.businessId;
        if (!businessId) {
            return res.status(400).json({ message: "Business ID is required." });
        }

        const { business, errorStatus, errorMessage } = await resolveOwnedBusiness(
            userId,
            businessId
        );
        if (errorStatus) {
            return res.status(errorStatus).json({ message: errorMessage });
        }

        const { name, description, price, currency, duration, image, isActive } =
            req.body || {};

        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({ message: "Service name is required." });
        }

        if (
            price === undefined ||
            price === null ||
            price === "" ||
            typeof price === "boolean" ||
            Number(price) < 0 ||
            !Number.isSafeInteger(Number(price))
        ) {
            return res.status(400).json({ message: "Price must be a non-negative integer in paise." });
        }

        if (
            duration === undefined ||
            duration === null ||
            duration === "" ||
            typeof duration === "boolean" ||
            Number(duration) < 1 ||
            !Number.isSafeInteger(Number(duration))
        ) {
            return res.status(400).json({ message: "Duration must be an integer of at least 1 minute." });
        }

        const service = await Service.create({
            businessId: business._id,
            name: name.trim(),
            description,
            price: Number(price),
            currency,
            duration: Number(duration),
            image,
            isActive,
        });

        return res.status(201).json({
            message: "Service created successfully.",
            service,
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ message: error.message });
        }
        console.error("Error creating service:", error);
        return res.status(500).json({ message: "Internal server error." });
    }
};

export const listServices = async (req, res) => {
    try {
        const userId = getAuthenticatedUserId(req);
        if (!userId) {
            return res.status(401).json({ message: "Authentication required." });
        }

        const businessId = req.params.businessId || req.query.businessId;
        const { isActive } = req.query;
        const filter = {};

        if (businessId) {
            const { business, errorStatus, errorMessage } = await resolveOwnedBusiness(
                userId,
                businessId
            );
            if (errorStatus) {
                return res.status(errorStatus).json({ message: errorMessage });
            }
            filter.businessId = business._id;
        } else {
            const ownedBusinesses = await Business.find({ ownerId: userId }).select("_id");
            if (ownedBusinesses.length === 0) {
                return res.status(200).json({ services: [], count: 0 });
            }
            filter.businessId = { $in: ownedBusinesses.map((b) => b._id) };
        }

        if (isActive === "true" || isActive === "false") {
            filter.isActive = isActive === "true";
        }

        const services = await Service.find(filter).sort({ createdAt: -1 });

        return res.status(200).json({
            services,
            count: services.length,
        });
    } catch (error) {
        console.error("Error fetching services:", error);
        return res.status(500).json({ message: "Internal server error." });
    }
};

export const getPublicBusinessServices = async (req, res) => {
    try {
        const identifier =
            req.params.businessId ||
            req.params.slug ||
            req.query.businessId ||
            req.query.slug;

        if (typeof identifier !== "string" || !identifier.trim()) {
            return res.status(400).json({ message: "Business ID or slug is required." });
        }

        const trimmed = identifier.trim();
        const businessQuery = isValidObjectId(trimmed)
            ? { _id: trimmed, status: "active" }
            : { slug: trimmed.toLowerCase(), status: "active" };

        const business = await Business.findOne(businessQuery).select(
            "businessName slug businessDescription category logo timezone"
        );
        if (!business) {
            return res.status(404).json({ message: "Business not found." });
        }

        const services = await Service.find({
            businessId: business._id,
            isActive: true,
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            business,
            services,
            count: services.length,
        });
    } catch (error) {
        console.error("Error fetching public business services:", error);
        return res.status(500).json({ message: "Internal server error." });
    }
};

export const getServiceById = async (req, res) => {
    try {
        const serviceId = req.params.id || req.params.serviceId;
        if (!isValidObjectId(serviceId)) {
            return res.status(400).json({ message: "Invalid service ID." });
        }

        const service = await Service.findById(serviceId).populate(
            "businessId",
            "businessName slug status ownerId"
        );
        if (!service || !service.businessId) {
            return res.status(404).json({ message: "Service not found." });
        }

        const userId = getAuthenticatedUserId(req);
        const isOwner =
            userId &&
            service.businessId.ownerId &&
            service.businessId.ownerId.toString() === userId.toString();

        if (!isOwner && (!service.isActive || service.businessId.status !== "active")) {
            return res.status(404).json({ message: "Service not found." });
        }

        return res.status(200).json({ service });
    } catch (error) {
        console.error("Error fetching service:", error);
        return res.status(500).json({ message: "Internal server error." });
    }
};

export const updateService = async (req, res) => {
    try {
        const userId = getAuthenticatedUserId(req);
        if (!userId) {
            return res.status(401).json({ message: "Authentication required." });
        }

        const serviceId = req.params.id || req.params.serviceId;
        const { service, errorStatus, errorMessage } = await findOwnedService(
            serviceId,
            userId
        );
        if (errorStatus) {
            return res.status(errorStatus).json({ message: errorMessage });
        }

        const { name, description, price, currency, duration, image, isActive } =
            req.body || {};

        let hasUpdates = false;

        if (name !== undefined) {
            if (typeof name !== "string" || !name.trim()) {
                return res.status(400).json({ message: "Service name cannot be empty." });
            }
            service.name = name.trim();
            hasUpdates = true;
        }

        if (price !== undefined) {
            if (
                price === null ||
                price === "" ||
                typeof price === "boolean" ||
                Number(price) < 0 ||
                !Number.isSafeInteger(Number(price))
            ) {
                return res.status(400).json({ message: "Price must be a non-negative integer in paise." });
            }
            service.price = Number(price);
            hasUpdates = true;
        }

        if (duration !== undefined) {
            if (
                duration === null ||
                duration === "" ||
                typeof duration === "boolean" ||
                Number(duration) < 1 ||
                !Number.isSafeInteger(Number(duration))
            ) {
                return res.status(400).json({ message: "Duration must be an integer of at least 1 minute." });
            }
            service.duration = Number(duration);
            hasUpdates = true;
        }

        if (description !== undefined) {
            service.description = description;
            hasUpdates = true;
        }

        if (currency !== undefined) {
            service.currency = currency;
            hasUpdates = true;
        }

        if (image !== undefined) {
            service.image = image;
            hasUpdates = true;
        }

        if (isActive !== undefined) {
            service.isActive = Boolean(isActive);
            hasUpdates = true;
        }

        if (!hasUpdates) {
            return res
                .status(400)
                .json({ message: "No valid fields provided for update." });
        }

        await service.save();

        return res.status(200).json({
            message: "Service updated successfully.",
            service,
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ message: error.message });
        }
        console.error("Error updating service:", error);
        return res.status(500).json({ message: "Internal server error." });
    }
};

export const toggleServiceStatus = async (req, res) => {
    try {
        const userId = getAuthenticatedUserId(req);
        if (!userId) {
            return res.status(401).json({ message: "Authentication required." });
        }

        const serviceId = req.params.id || req.params.serviceId;
        const { service, errorStatus, errorMessage } = await findOwnedService(
            serviceId,
            userId
        );
        if (errorStatus) {
            return res.status(errorStatus).json({ message: errorMessage });
        }

        service.isActive =
            req.body?.isActive !== undefined
                ? Boolean(req.body.isActive)
                : !service.isActive;

        await service.save();

        return res.status(200).json({
            message: `Service ${service.isActive ? "activated" : "deactivated"} successfully.`,
            service,
        });
    } catch (error) {
        console.error("Error toggling service status:", error);
        return res.status(500).json({ message: "Internal server error." });
    }
};

export const deleteService = async (req, res) => {
    try {
        const userId = getAuthenticatedUserId(req);
        if (!userId) {
            return res.status(401).json({ message: "Authentication required." });
        }

        const serviceId = req.params.id || req.params.serviceId;
        const { service, errorStatus, errorMessage } = await findOwnedService(
            serviceId,
            userId
        );
        if (errorStatus) {
            return res.status(errorStatus).json({ message: errorMessage });
        }

        const hasActiveBookings = await Booking.exists({
            serviceId: service._id,
            status: { $in: ["pending", "confirmed"] },
        });
        
        if (hasActiveBookings) {
            return res.status(409).json({
                message:
                    "Cannot delete a service with pending or confirmed bookings. Deactivate it instead.",
            });
        }

        await service.deleteOne();

        return res.status(200).json({
            message: "Service deleted successfully.",
        });
    } catch (error) {
        console.error("Error deleting service:", error);
        return res.status(500).json({ message: "Internal server error." });
    }
};
