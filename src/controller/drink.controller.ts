import {Request ,Response } from "express";
import {addADrink,getAllDrinks, updateADrink, deleteADrink,} from "../services/drink.service.js";
import {getCategoryUsingName} from "../services/category.service.js"
import {generateSlug} from "../utils/slugGenerator.js"
export const addDrink = async  (req:Request, res:Response) =>{
    
    let  {category, ...rest} = req.body;
     category = await  getCategoryUsingName(category);
    let drinkSlug = generateSlug( rest.name);
    rest.slug = drinkSlug
    console.log(rest);
    let addedDrink = await addADrink(rest,category.id);
   
    if(!addedDrink) return res.status(500).json({message:"Failed to add drinks"});
    return res.status(200).json({message:"Drink Added", addedDrink});
}
export const fetchDrinks = async (req:Request, res:Response)=>{
    let allDrinks = await  getAllDrinks();
    if(!allDrinks ) return res.status(404).json({message:"Failed to fetch drinks"});
   
    return res.json({data: allDrinks});
}
export const updateDrink = async (req: Request, res: Response) => {
    const id = req.params.id;
   
    if (typeof id !== "string" || !id) {
        return res.status(400).json({ message: "Drink id is required" });
    }
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ message: "No update data provided" });
    }
    if (req.body?.name ){
        req.body.slug = generateSlug(req.body?.name);
    }
    console.log(id,req.body);
    const updatedDrink = await updateADrink(id, req.body);
    if (!updatedDrink) {
        return res.status(404).json({ message: "Drink not found or could not be updated" });
    }
    return res.json({ message: "Drink updated", data: updatedDrink });
};

export const removeDrink = async (req: Request, res: Response) => {
    const id = req.params.id;

    if (typeof id !== "string" || !id) {
        return res.status(400).json({ message: "Drink id is required" });
    }
    const deletedDrink = await deleteADrink(id);
    if (!deletedDrink) {
        return res.status(404).json({ message: "Drink not found or could not be deleted" });
    }
    return res.json({ message: "Drink deleted successfully", data: deletedDrink });
};