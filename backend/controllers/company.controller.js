import { Company } from "../models/company.model.js"
import cloudinary from "../utils/cloudinary.js";
import getDatauri from "../utils/datauri.js";

export const registerCompany = async (req, res) => {
    try {
        console.log(" [registerCompany] Headers:", req.headers);
        console.log(" [registerCompany] Cookies:", req.cookies);
        console.log(" [registerCompany] req.id:", req.id);

        const { companyName } = req.body;
        if (!companyName) {
            return res.status(400).json({
                message: "Company name is required !",
                success: false
            });
        }
        let company = await Company.findOne({ name: companyName });
        if (company) {
            return res.status(400).json({
                message: "You cannot register same company",
                success: false
            });

        };
        console.log("REQ.ID:", req.id);
        company = await Company.create({
            name: companyName,
            userId: req.id

        });
        return res.status(201).json({
            message: "company registered successfully",
            company,
            success: true
        })
    } catch (error) {
        console.log(error);

    };
};
//it shows all companies created by the logged-in user 
export const getCompany = async (req, res) => {
    try {
        console.log("req.id", req.id);

        const userId = req.id;
        const companies = await Company.find({ userId : req.id }).populate('userId')
        console.log("Fetched Companies:", companies);
        if (!companies) {
            return res.status(404).json({
                message: "Companies Not Found",
                success: false
            });
        };
        return res.status(200).json({
            companies,
            success: true
        })
    } catch (error) {
        console.log(error);

    };
};
//when someone wants to view a single company's details 
export const getCompanyById = async (req, res) => {
    try {
        const CompanyId = req.params.id;
        const company = await Company.findById(CompanyId);
        if (!company) {
            return res.status(404).json({
                message: "Company Not Found",
                success: false
            });
        };
        return res.status(200).json({
            company,
            success: true
        })
    } catch (error) {
        console.log(error);
    };
};
//this updates company details 
export const updateCompany = async (req, res) => {
    try {
        const { name, description, location, website } = req.body;
        const file = req.file;

        let logo;

        if (file) {
            const fileUri = getDatauri(file).content;
            const cloudResponse = await cloudinary.uploader.upload(fileUri);
            logo = cloudResponse.secure_url;
        }

        const updateData = {
            name,
            description,
            location,
            website,
        };

        if (logo) {
            updateData.logo = logo;
        }

        const company = await Company.findByIdAndUpdate(req.params.id, updateData, { new: true });

        if (!company) {
            return res.status(404).json({
                message: "Company Not Found",
                success: false
            });
        };

        return res.status(200).json({
            message: "Company information updated successfully",
            success: true,
            company
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server error",
            success: false
        });
    }
}
