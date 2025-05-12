import express from "express";
import { loginUser, adminUser, registerUser } from "../controller/userController.js";

const userRoute = express.Router();

userRoute.post('/register', registerUser)
userRoute.post('/login', loginUser)
userRoute.post('/admin', adminUser)

export default userRoute;