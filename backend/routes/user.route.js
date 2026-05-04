import express from 'express';
import { login, register, logout, updateProfile, getUser } from '../controllers/user.controller.js';
import isAuthenticated from '../middlewares/isAuthenticated.js';
import { singleUpload, profileUpload } from '../middlewares/multer.js';

const router = express.Router();

// Register (profile photo optional)
router.route("/register").post(singleUpload, register);

// Login/Logout
router.route("/login").post(login);
router.route("/logout").get(logout);

//  Update profile (resume + profile photo + other details)
router.route("/profile/update").post(
  isAuthenticated,
  profileUpload, // <-- handles both resume + profilePhoto
  updateProfile
);

// Get user details
router.get('/getuser', isAuthenticated, getUser);


export default router;
