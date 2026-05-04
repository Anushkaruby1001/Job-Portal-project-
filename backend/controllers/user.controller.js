import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { log } from "console";
import jwt from 'jsonwebtoken';
import getDatauri from "../utils/datauri.js";
import cloudinary from '../utils/cloudinary.js';
import sendToken from "../utils/sendToken.js";
export const register = async (req, res) => {
  try {
    const { fullname, email, phoneNumber, password, role } = req.body;
    const file = req.file;

    console.log("BODY:", req.body);
    console.log("FILE:", file);
    console.log("ROLE RECEIVED:", role);

    // Check required fields
    if (!fullname || !email || !phoneNumber || !password || !role || !file) {
      return res.status(400).json({
        message: "Something is missing",
        success: false,
      });
    }

    // Check if user already exists
    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({
        message: "User already exists",
        success: false,
      });
    }

    //  Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Upload to Cloudinary
    const fileUri = getDatauri(file);
    const myCloud = await cloudinary.uploader.upload(fileUri.content);

    //  Create new user with hashed password
const newUser = await User.create({
      fullname,
      email,
      phoneNumber,
      password: hashedPassword,
      role,
      profile: {
        profilePhoto: myCloud.secure_url,   // consistent with getUser & updateProfile
      },
    });

    //  Send token
    sendToken(newUser, 201, res);

  } catch (error) {
    console.log("Register Error:", error);
    return res.status(500).json({
      message: "Server Error",
      success: false,
    });
  }
};

// import sendToken from "../utils/sendToken.js";

export const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    console.log(" Requested role:", role);

    if (!email || !password || !role) {
      return res.status(400).json({
        message: "Something is missing",
        success: false,
      });
    }

    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "Incorrect email or Password!",
        success: false
      });
    }

    console.log("Stored user role:", user.role);

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      return res.status(400).json({
        message: "Incorrect email or Password!",
        success: false
      });
    }

    if (role !== user.role) {
      return res.status(400).json({
        message: "Account does not exist with current role.",
        success: false,
      });
    }

    // Use sendToken instead of duplicating logic
    sendToken(user, 200, res);

  } catch (error) {
    console.log("Login Error:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};


export const logout = async (req, res) => {
  try {
    return res.status(200).cookie("token", "", { maxAge: 0 }).json({
      message: "Logged out Successfully",
      success: true,
    })
  } catch (error) {
    console.log(error)
  }
}
export const updateProfile = async (req, res) => {
  try {
    const userId = req.id; // set in isAuthenticated
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        success: false,
      });
    }

    //  update text fields (if provided in req.body)
    const { fullname, bio, skills } = req.body;
    if (fullname) user.fullname = fullname;
    if (bio) user.profile.bio = bio;
    if (skills) user.profile.skills = skills.split(",").map(s => s.trim());

    // handle file uploads (if provided)
    if (req.files?.resume) {
  const fileUri = getDatauri(req.files.resume[0]);
  const result = await cloudinary.uploader.upload(fileUri.content, {
    resource_type: "raw",  // correct for PDFs
    // format: "pdf",         //  force PDF format
  });
  user.profile.resume = result.secure_url;
  user.profile.resumeOriginalName = req.files.resume[0].originalname;
}


    if (req.files?.profilePhoto) {
      const fileUri = getDatauri(req.files.profilePhoto[0]);
      const result = await cloudinary.uploader.upload(fileUri.content, {
        resource_type: "image",
      });
      user.profile.profilePhoto = result.secure_url;
    }

    await user.save();

    return res.status(200).json({
      message: "Profile updated successfully",
      success: true,
      user,
    });

  } catch (error) {
    console.log(" Update Profile Error:", error);
    return res.status(500).json({
      message: "Something went wrong while updating profile",
      success: false,
    });
  }
};


export const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.id); // req.id must be set by auth middleware
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    return res.status(200).json({
      success: true,
      data: {
        _id: user._id,
        fullname: user.fullname,
        email: user.email,
        phoneNumber: user.phoneNumber,
        role: user.role,
        profile: {
          bio: user.profile?.bio || "",
          skills: user.profile?.skills || [],
          resume: user.profile?.resume || "",
          resumeOriginalName: user.profile?.resumeOriginalName || "",
          profilePhoto: user.profile?.profilePhoto || "", //  this is the problem
        }
      }
    });
  } catch (err) {
    console.log("GetUser error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// optional depending on how you're organizing:
// 

