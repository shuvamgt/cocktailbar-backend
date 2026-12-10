export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateCategoryInput {
  name: string;
  slug: string;
  description?: string | null;
  image?: string | null;
  isActive?: boolean;
}


export interface UpdateCategoryInput{
  name?:string,
  description?: string 
}


