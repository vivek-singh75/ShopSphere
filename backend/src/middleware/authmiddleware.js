const jwt = require("jsonwebtoken");


async function authMiddleware(req, res , next) {
    try {
        const token = req.cookies?.token

        if(!token){
            return res.status(500).json({
                success : false,
                message : "Unauthorized Access"
            });
        }

        const decoded = await jwt.verify(token , process.env.JWT_KEY);

        if(!decoded){
            return res.status(500).json({
                success : false,
                message : "Unauthorized Access"
            });
        }


        req.user = { userId : decoded.userId}

        next()

    } catch (error) {
        console.log(error)
        return res.status(401).json({
            success: false,
            message: "Session expired. Please login again."
        });
    }
}

module.exports = authMiddleware