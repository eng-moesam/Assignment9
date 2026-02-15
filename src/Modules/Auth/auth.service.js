import userModel from '../../DB/Models/User.Model.js';
import bcrypt, { hashSync } from 'bcryptjs';
import jwt from 'jsonwebtoken';
import cryptoJs from "crypto-js";
import { JWT_SECRET, PHONE_SECRET, SALT_ROUNDS } from '../../../config/config.service.js';
const { AES } = cryptoJs;

export async function signupService(userData) {
    const { name, email, password, phone, age } = userData;

    const exists = await userModel.findOne({ email });
    if (exists) {
        throw new Error("Email already exists.");
    }

    const hashedPassword = hashSync(password, parseInt(SALT_ROUNDS));
    const encryptedPhone = AES.encrypt(phone, PHONE_SECRET).toString();

    const newUser = await userModel.create({
        name, email, password: hashedPassword, phone: encryptedPhone, age
    });
    return newUser;
}
export const loginService = async ({ email, password }) => {
    const user = await userModel.findOne({ email });
    if (!user) {
        throw new Error("Invalid email or password");

    }

    const match = bcrypt.compareSync(password, user.password);
    if (!match) {
        throw new Error("Invalid email or password");
    }

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1h' });
    return token;
};


export async function updateUserService(userId, data) {
    if (data.email) {
        const exists = await userModel.findOne({ email: data.email, _id: { $ne: userId } });
        if (exists) {
            throw new Error("Email already exists");
        }
    }
    const updated = await userModel.findByIdAndUpdate(userId, data, { new: true });
    return updated;
}

export async function deleteUserService(userId) {
    const deleted = await userModel.findByIdAndDelete(userId);
    if (!deleted) {
        throw new Error("User not found");
    }
    return deleted;
}

export async function getUserDataService(userId) {
    return await userModel.findById(userId);
}