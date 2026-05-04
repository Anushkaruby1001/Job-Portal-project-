import jwt from 'jsonwebtoken';
import { User } from '../models/user.model.js';

const isAuthenticated = async (req, res, next) => {
    try {
        const token = req.cookies.token;
        console.log(" Middleware Token:", token); // DEBUG: See if token is received

        if (!token) {
            return res.status(401).json({
                message: "User not Authenticated",
                success: false,
            });
        }

        const decode = jwt.verify(token, process.env.JWT_SECRET);
        console.log("Decoded userId:", decode.userId); // DEBUG: See if JWT decoded

        if (!decode) {
            return res.status(401).json({
                message: "Invalid token",
                success: false,
            });
        }

        const user = await User.findById(decode.userId).select("-password");
        if (!user) {
            return res.status(401).json({
                message: "User not found",
                success: false,
            });
        }

        req.user = user;
        req.id = user._id;
        console.log("req.id set to:", req.id); // DEBUG: Final check

        
        next();
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Authentication error",
            success: false
        });
    }
};

export default isAuthenticated;
