import Service from "../models/services.model.js";


export const listServices = async (req, res) => {
    try {
        const services = await Service.find({ businessId: req.user.businessId, isActive: true });
        res.status(200).json({ services });
    }catch (error) {
        console.error("Error fetching services:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}