    import jwt from "jsonwebtoken";
    import User from "../models/User.js";

    const protect = async (req, res, next) => {
    let token;

    // check cheyyali aa token authorization header lo undho ledho ani
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer ")
    ) {
        try {
        token = req.headers.authorization.split(" ")[1];

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach user to request
        req.user = await User.findById(decoded.id).select("-password");

        if (!req.user) {
            return res.status(401).json({
            success: false,
            error: "User not found",
            statusCode: 401,
            });
        }

        return next(); 
        } catch (error) {
        console.error("Auth middleware error:", error.message);

        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
            success: false,
            error: "Token has expired",
            statusCode: 401,
            });
        }

        return res.status(401).json({
            success: false,
            error: "Not authorized, token invalid",
            statusCode: 401,
        });
        }
    }

    // No token case
    return res.status(401).json({
        success: false,
        error: "Not authorized, no token",
        statusCode: 401,
    });
    };

    export default protect;
