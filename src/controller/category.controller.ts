import type { Request, Response}from "express";
import {getAllCategory, addACategory , udpateACategory, deleteACategory} from "../services/category.service.js"
import {generateSlug} from "../utils/slugGenerator.js";
import { isArray } from "node:util";
export const fetchCategory =async  (req:Request,res:Response)=>{
    
    try{
        let categories  = await getAllCategory();
        if (!categories || categories.length === 0){
            return res.status(404).json({
                message: "No Categories Found"
            });
        } 
      
        res.json({
            data:categories
        })
    }catch{
        throw Error ("Couldn't Fetch Category")
    }
}
export const addCategory = async (req:Request,res:Response)=>{
    const {name , description} = req.body;
    try{
        let slug:string = generateSlug(name);
        let category = await addACategory({name, description, slug});
        res.json({
            message:`${category} added`
        });
    }catch{
        res.status(500).json({
            message:"Something Went Wrong..."
        });
    }
}

export const updateCategory = async (req:Request, res:Response)=>{
    let  categoryId = req.params.id;
  
    try{
        if(!req.body){
            return res.status(401).json({
                message:"name or description must be provided"
            });
        }
        
        if (typeof categoryId === "string"){
            
          await udpateACategory(req.body, categoryId);
         
        }
        res.json({
            message:"Category Updated"
        });
    }catch{
        res.status(500).json({message:"Couldn't Update the category"});
    }
}

export const deleteCategory =async (req:Request, res:Response ) =>{
    let categoryId:string ="" ;

    if(typeof req.params.id === "string"){
         categoryId = req.params.id;
    }
    console.log(categoryId)
    try{

        await deleteACategory(categoryId);
        res.json({
            message:"Category Deleted Successfully"
        });
    }catch{
        res.status(500).json({
            message:"Couldn't Delete Category"
        });
    }

}