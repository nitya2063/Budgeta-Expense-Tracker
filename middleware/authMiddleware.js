import jwt from "jsonwebtoken";
import User from "../models/User.js";

const protect = async (req, res, next) => {
    let token;

    // Check if token exists in request headers
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
    ) {
        try {
            // Get token from header
            token = req.headers.authorization.split(" ")[1];

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Get user from database (without password)
            req.user = await User.findById(decoded.id).select("-password");

            // Continue to next middleware/controller
            next();

        } catch (error) {
            return res.status(401).json({
                message: "Not authorized, token failed"
            });
        }
    }

    if (!token) {
        return res.status(401).json({
            message: "Not authorized, no token"
        });
    }
};

export { protect };