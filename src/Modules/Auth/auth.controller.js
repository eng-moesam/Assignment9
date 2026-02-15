import express from "express"
import * as authservice from "./auth.service.js"
import auth from "../../Middleware/auth.middleware.js";


const authRouter = express.Router()

authRouter.post("/signUp", async (req, res, next) => {
    try {
        const result = await authservice.signupService(req.body);
        res.status(201).json({ message: "User added successfully.", result });
    } catch (error) {
        next(error)
    }
})

authRouter.post("/logeIn", async (req, res, next) => {

    try {
        const token = await authservice.loginService(req.body);
        return res.status(200).json({ message: "Login successful", token });
    } catch (error) {
        next(error);
    }

})

authRouter.patch("/", auth, async (req, res, next) => {
    console.log("req.user:", req.user);
    const { _id, ...data } = req.body
    try {
        const user = await authservice.updateUserService(req.user._id, data);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json({ message: "User updated", user });
    } catch (error) {
        next(error)
    }

})
authRouter.delete("/", auth, async (req, res, next) => {

    try {
        await authservice.deleteUserService(req.user._id);
        res.json({ message: "User deleted" });
    } catch (error) {
        next(error)
    }

})
authRouter.get("/", auth, async (req, res, next) => {

    try {
        const user = await authservice.getUserDataService(req.user._id);
        res.json(user);
    } catch (error) {
        next(error)
    }
})



export default authRouter

