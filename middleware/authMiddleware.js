const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    try {

        let token;

        // Check authorization header
        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer")
        ) {

            // Get token from header
            token = req.headers.authorization.split(" ")[1];

            console.log("TOKEN:", token);

            // Verify token
            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET
            );

            console.log("DECODED:", decoded);

            // Save user data in request
            req.user = decoded;

            next();

        } else {
            return res.status(401).json({
                message: "No Token Provided"
            });
        }

    } catch (error) {

        console.log(error);

        return res.status(401).json({
            message: "Invalid Token",
            error: error.message
        });

    }
};

module.exports = authMiddleware;