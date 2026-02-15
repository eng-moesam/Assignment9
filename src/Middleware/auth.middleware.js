import jwt from 'jsonwebtoken';
const { verify } = jwt;
import userModel from '../DB/Models/User.Model.js';
import { JWT_SECRET } from '../../config/config.service.js';

const auth = async (req, res, next) => {
    try {
        const { token } = req.headers;
        if (!token) return res.status(401).json({ message: "Token required" });

        const decoded = verify(token, JWT_SECRET);
        if (!decoded?.id) return res.status(400).json({ message: "Invalid token payload" });

        const user = await userModel.findById(decoded.id);
        if (!user) return res.status(404).json({ message: "User not found" });

        req.user = user;
        next();
    } catch (error) {
        res.status(500).json({ message: "Auth Error", error: error.message });
    }
};

export default auth;