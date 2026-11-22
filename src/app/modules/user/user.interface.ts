import { Types } from "mongoose"

 


export type Tuser = {
    userName: string,
    email: string,
    number: Number,
    profileImage: string,
    gender: 'male' | 'female' | 'others';
    role: 'user';
    savedProducts: Types.ObjectId[];
    isDeleted : boolean,
    isActive : boolean,
    isEmailVerified : boolean,
}