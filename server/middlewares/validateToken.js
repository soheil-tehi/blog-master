import jwt from "jsonwebtoken";
import "dotenv/config";
const validateToken = (req, res, next) => {
    try {

        console.log(21212, req.cookies.token);

        const token = req.cookies.token;
        if (!token) return res.status(401).json("Not authenticated");
        const tokenData = jwt.verify(token, process.env.ACCESSS_TOKEN_SECRETKEY);
        req.tokenData = tokenData;
        next();
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export default validateToken;