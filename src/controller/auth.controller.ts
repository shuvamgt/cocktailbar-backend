import type { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import bcrypt from 'bcrypt';
import {getUser, generateToken} from "../utils/auth.js";
import {createUser,getUserByEmail} from "../services/user.service.js"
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

export const handleRegister = async (req: Request, res: Response) => {
    try {
        if (!validationResult(req).isEmpty()) {
            return res.status(400).json({ errors: validationResult(req).array() });
        }
        const { email,name, password } = req.body;
        const existingUser = await getUserByEmail(email);
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await createUser({ email, password: hashedPassword, role:"Admin", name });
        res.status(201).json({ message: 'Admin registered successfully', user: newUser });
    } catch (error) {
        console.error('Error during registration:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}


export const checkCookieLogin =(req:Request, res:Response)=>{
    return res.json({user: req.user});
} 