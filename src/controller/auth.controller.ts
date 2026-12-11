import type { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import bcrypt from 'bcrypt';
import type { JwtPayload } from 'jsonwebtoken';
import {getUser, generateToken} from "../utils/auth.js";
import {createUser,getUserByEmail,getUserById,updateUserPassword} from "../services/user.service.js"
import type {User} from "../types/usertypes.js"
export const handleLogin = async (req: Request, res: Response) => {
    try{

        if (!validationResult(req).isEmpty()) {
            return res.status(400).json({ errors: validationResult(req).array() });
        }
        const { email, password } = req.body;
       
        const user = await getUserByEmail(email);
        if(user && await bcrypt.compare(password, user?.password)){
            const token = generateToken(user);
            res.cookie('token', token).json({ message: "Login Successful" });
        } else {
            res.status(401).json({ message: 'Invalid credentials' });
        }
    }catch(error){
        console.error('Error during login:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}




export const changePassword = async (req: Request, res: Response) => {
    try {
        const payload = req.user;

        if (!payload || typeof payload === "string") {
            return res.status(401).json({ message: "Login required" });
        }

        const userId = (payload as JwtPayload & { id?: string }).id;
        if (!userId) {
            return res.status(401).json({ message: "Invalid session" });
        }

        const { newPassword } = req.body ?? {};

        if (typeof newPassword !== "string") {
            return res.status(400).json({ message: "New password is required" });
        }

        if (newPassword.length < 8) {
            return res.status(400).json({ message: "New password must be at least 8 characters long" });
        }

        const user = await getUserById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await updateUserPassword(userId, hashedPassword);

        return res.json({ message: "Password updated successfully" });
    } catch (error) {
        console.error("Error changing password:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const checkCookieLogin =(req:Request, res:Response)=>{
    return res.json({user: req.user});
} 