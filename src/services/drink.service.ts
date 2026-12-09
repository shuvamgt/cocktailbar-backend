import {CreateDrinkInput} from "../types/drink.js"
import {prisma } from "../config/prisma.js"
export const addADrink = async (drinkData:CreateDrinkInput,categoryId:string):Promise<CreateDrinkInput | null>=>{
        try{
           return  await prisma.drink.create({
                data:{
                    ...drinkData,
                    category:{
                        connect:{
                            id:categoryId
                        }
                    }
                }
            });
        }catch{
            return null
        }
}
export const getAllDrinks = async ()=>{
    try{
        return await prisma.drink.findMany({
            include:{
                category:{
                    select:{
                        name:true
                    }
                }
            }
        });
    }catch{
        return null
    }
}