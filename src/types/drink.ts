export interface CreateDrinkInput{
    id? : string,
    name:string ,
    slug:string ,
    description:string, 
    price:number,
    category?:string
}

export interface UpdateDrinkInput {
    name?: string;
    slug?: string;
    description?: string;
    price?: number;
    images?: string[];
    ingredients?: string[];
    isAlcoholic?: boolean;
    alcoholContent?: number | null;
    isAvailable?: boolean;
    isFeatured?: boolean;
    categoryId?: string;
}