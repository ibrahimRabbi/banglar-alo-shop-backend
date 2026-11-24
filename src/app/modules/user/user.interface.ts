import { Types } from "mongoose"

 


export type Tuser = {
    userName: string;
    email: string;
    number: Number;
    password: string;
    profileImage: string;
    gender: 'male' | 'female' | 'others';
    role: 'user' |'admin';
    savedProducts: Types.ObjectId[];
    isDeleted: boolean;
    isActive: boolean;
    isEmailVerified: boolean;
    remember: boolean;
}