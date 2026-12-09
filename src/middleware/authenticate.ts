import {getUser} from "../utils/auth.js"
import type{Request , Response ,NextFunction } from "express";

export const authenticate=(req:Request,res:Response, next:NextFunction)=> {

    let token = req.cookies.token;
    if (!token) {
    res.status(401).json({
      message: "Login required",
    });
    return;
  }
  try {
    const decoded = getUser(token);
    if(!decoded){
        throw new Error("Invalid or expired token");
    }
     req.user = decoded;
    next();
  } catch {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
}