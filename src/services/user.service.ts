import type { User } from '../types/usertypes.js';
import { prisma } from '../config/prisma.js';
export async function createUser(userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>){
    try{
         const user = await prisma.user.create({
         data: userData
        });
         return user;
    }catch(error){
        throw new Error(`Error creating user: ${error}`);
    }finally{
        await prisma.$disconnect();
    }
}
export async function getUserByEmail(email: string): Promise<User | null> {
    try {
        const user = await prisma.user.findUnique({
            where: { email },
        });
        return user;
    } catch (error) {
        throw new Error(`Error retrieving user by email: ${error}`);
    } finally {
        await prisma.$disconnect();
    }}