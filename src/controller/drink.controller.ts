import {Request ,Response } from "express";
import {addADrink,getAllDrinks} from "../services/drink.service.js";
export const addDrink = async  (req:Request, res:Response) =>{
    const {categoryId, ...rest} = req.body;
    let addedDrink = await addADrink(rest, categoryId);
    if(!addedDrink) return res.status(500).json({message:"Failed to add drinks"});
    return res.status(200).json({message:"Drink Added", addedDrink});
}
export const fetchDrinks = async (req:Request, res:Response)=>{
    let allDrinks = await  getAllDrinks();
    if(!allDrinks ) return res.status(404).json({message:"Failde to fetch drinks"});
    return res.json({data: allDrinks});
}   