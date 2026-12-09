export interface CreateDrinkInput{
    id? : string,
    name:string ,
    slug:string ,
    description:string, 
    price:GLfloat,
    category?:string
}