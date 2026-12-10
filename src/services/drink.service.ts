import {CreateDrinkInput, UpdateDrinkInput} from "../types/drink.js"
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
        }catch(e){
            console.log(e)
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

export const updateADrink = async (id: string, drinkData: UpdateDrinkInput) => {
    try {
        const { category, ...rest } = drinkData;
        console.log(drinkData)
        return await prisma.drink.update({
            where: { id:id},
            data: {
                ...rest,
               
            },
           
        });
    } catch (e){
        console.log(e)
        return null;
    }
}

export const deleteADrink = async (id: string) => {
    try {
        return await prisma.drink.delete({
            where: { id }
        });
    } catch {
        return null;
    }
}