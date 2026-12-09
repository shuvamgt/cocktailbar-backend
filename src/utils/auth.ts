import jwt from 'jsonwebtoken';
import dotenv from "dotenv";
dotenv.config();
export function getUser(token: string){
    try{
        const decoded =  jwt.verify(token, process.env.JWT_SECRET||"");
        return decoded;
    }catch(err){
        return null;
    }
}

export function generateToken(user: any){
    const payload = {
        id: user.id,
        name:user.name,
        email: user.email,
        role: user.role
    };
    return jwt.sign(payload, process.env.JWT_SECRET||"", { expiresIn: '1h' });
}
