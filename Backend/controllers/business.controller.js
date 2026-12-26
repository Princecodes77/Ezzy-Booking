import mongoose from "mongoose";
import Business from "../models/business.model.js";
import slugify from "../utils/slug.util.js";

const getAuthenticatedUserId = (req) => req.userId || req.user?.id || null;

const isValidObjectId = (id) =>
    typeof id === "string" && mongoose.Types.ObjectId.isValid(id);

/**
 * Lists all businesses owned by the currently authenticated user.
 */
export const getMyBusinesses = async (req, res) => {
    try {
        const userId = getAuthenticatedUserId(req);
        if (!userId) {
            return res.status(401).json({ message: "Authentication required." });
        }

        const businesses = await Business.find({ ownerId: userId }).sort({
            createdAt: -1,
        });

        return res.status(200).json({
            businesses,
            count: businesses.length,
        });
    } catch (error) {
        console.error("Error fetching user businesses:", error);
        return res.status(500).json({ message: "Internal server error." });
    }
};

/**
 * Fetches a single business by ID, ensuring the logged-in user owns it.
 */
export const getBusinessById = async (req, res) => {
    try {
        const userId = getAuthenticatedUserId(req);
        if (!userId) {
            return res.status(401).json({ message: "Authentication required." });
        }

        const { id } = req.params;
        if (!isValidObjectId(id)) {
            return res.status(400).json({ message: "Invalid business ID." });
        }

        const business = await Business.findById(id);
        if (!business) {
            return res.status(404).json({ message: "Business not found." });
        }

        if (business.ownerId.toString() !== userId.toString()) {
            return res.status(403).json({
                message: "You do not have permission to access this business.",
            });
        }

        return res.status(200).json({ business });
    } catch (error) {
        console.error("Error fetching business:", error);
        return res.status(500).json({ message: "Internal server error." });
    }
};

/**
 * Creates a new business owned by the currently authenticated user.
 */
export const createBusiness = async (req, res) => {
    try {
        const userId = getAuthenticatedUserId(req);
        if (!userId) {
            return res.status(401).json({ message: "Authentication required." });
        }

        const {
            businessName,
            slug,
            businessDescription,
            category,
            logo,
            contactEmail,
            contactPhone,
            businessAddress,
            timezone,
        } = req.body || {};

        if (typeof businessName !== "string" || !businessName.trim()) {
            return res.status(400).json({ message: "Business name is required." });
        }

        if (typeof category !== "string" || !category.trim()) {
            return res.status(400).json({ message: "Business category is required." });
        }

        const normalizedSlug =
            (
                typeof slug === "string" && slug.trim()
                    ? slug.trim()
                    : businessName.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")
            )
                .toLowerCase()
                .replace(/^-+|-+$/g, "") || "business";

        const existingSlug = await Business.findOne({ slug: normalizedSlug });
        if (existingSlug) {
            return res.status(409).json({
                message: "A business with this slug already exists.",
            });
        }

        const business = await Business.create({
            ownerId: userId,
            businessName: businessName.trim(),
            slug: normalizedSlug,
            businessDescription,
            category: category.trim(),
            logo,
            contactEmail,
            contactPhone,
            businessAddress,
            timezone,
        });

        return res.status(201).json({
            message: "Business created successfully.",
            business,
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ message: error.message });
        }
        console.error("Error creating business:", error);
        return res.status(500).json({ message: "Internal server error." });
    }
};

/**
 * Updates an existing business owned by the currently authenticated user.
 */
export const updateBusiness = async (req, res) => {
    try {
        const userId = getAuthenticatedUserId(req);
        if (!userId) {
            return res.status(401).json({ message: "Authentication required." });
        }

        const { id } = req.params;
        if (!isValidObjectId(id)) {
            return res.status(400).json({ message: "Invalid business ID." });
        }

        const business = await Business.findById(id);
        if (!business) {
            return res.status(404).json({ message: "Business not found." });
        }

        if (business.ownerId.toString() !== userId.toString()) {
            return res.status(403).json({
                message: "You do not have permission to update this business.",
            });
        }

        const {
            businessName,
            businessDescription,
            category,
            logo,
            contactEmail,
            contactPhone,
            businessAddress,
            timezone,
            status,
        } = req.body || {};

        if (
            businessName !== undefined &&
            (typeof businessName !== "string" || !businessName.trim())
        ) {
            return res.status(400).json({ message: "Business name must not be empty." });
        }

        if (
            category !== undefined &&
            (typeof category !== "string" || !category.trim())
        ) {
            return res.status(400).json({ message: "Business category must not be empty." });
        }

        if (businessName !== undefined) business.businessName = businessName.trim();
        if (category !== undefined) business.category = category.trim();
        if (businessDescription !== undefined) business.businessDescription = businessDescription;
        if (logo !== undefined) business.logo = logo;
        if (contactEmail !== undefined) business.contactEmail = contactEmail;
        if (contactPhone !== undefined) business.contactPhone = contactPhone;
        if (businessAddress !== undefined) business.businessAddress = businessAddress;
        if (timezone !== undefined) business.timezone = timezone;
        if (status !== undefined) business.status = status;

        if (business.isModified("businessName") || !business.slug) {
            const baseSlug =
                slugify(business.businessName, { lower: true, strict: true }) ||
                "business";
            let finalSlug = baseSlug;
            let counter = 1;

            while (
                await Business.findOne({
                    slug: finalSlug,
                    _id: { $ne: business._id },
                })
            ) {
                finalSlug = `${baseSlug}-${counter}`;
                counter += 1;
            }

            business.slug = finalSlug;
        }

        await business.save();

        return res.status(200).json({
            message: "Business updated successfully.",
            business,
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ message: error.message });
        }
        console.error("Error updating business:", error);
        return res.status(500).json({ message: "Internal server error." });
    }
};
