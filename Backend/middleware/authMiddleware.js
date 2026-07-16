import jwt from "jsonwebtoken";
import User from "../models/User.js";

const protect = async (req, res, next) => {
    let token;

    console.log("================================");
    console.log("Authorization Header:", req.headers.authorization);

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
    ) {
        try {
            // Get token from header
            token = req.headers.authorization.split(" ")[1];

            console.log("Received Token:", token);

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            console.log("Decoded Token:", decoded);

            // Get user from database (without password)
            req.user = await User.findById(decoded.id).select("-password");

            console.log("Authenticated User:", req.user);

            next();

        } catch (error) {

            console.log("JWT Verification Error:", error.message);

            return res.status(401).json({
                message: "Not authorized, token failed"
            });
        }
    }

    if (!token) {

        console.log("No Token Found");

        return res.status(401).json({
            message: "Not authorized, no token"
        });
    }
};

export { protect };