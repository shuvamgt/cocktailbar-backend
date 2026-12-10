import { prisma } from "../config/prisma.js";
import type { Category, CreateCategoryInput, UpdateCategoryInput } from "../types/categorytypes.js";

export const getAllCategory = async (): Promise<Category[]> => {
  return prisma.category.findMany({
    orderBy: { createdAt: "desc" },
  });
};

export const addACategory = async (data: CreateCategoryInput): Promise<Category> => {
  return prisma.category.create({
    data,
  });
};


export const udpateACategory  = async (data:UpdateCategoryInput, id:string):
Promise<Category> =>{
   
    return prisma.category.update({
        data:data,
        where:{
            id:id
        },
    })
}
export const deleteACategory = async (id:string  )=>{
    try{
        console.log(id)
       await prisma.category.delete({
            where:{
                id:id
            }
        });
    }catch{
        throw new Error ("Unable to delete Category");
    }
}

export const getCategoryUsingName = async (categoryName:string)=>{
    try{
       return  prisma.category.findFirst({
            where:{
                name:categoryName
            },
            select:{
                id:true
            }
        })
    }catch{
        return null
    }
}