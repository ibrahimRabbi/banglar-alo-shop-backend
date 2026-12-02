import { RequestHandler} from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { envData } from "../config";
import { sellerModel } from "../modules/seller/seller.model";
 

 
export const sellerAuthentication:RequestHandler = async (req,res,next) => {

    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
             throw new Error("Unauthorized: No token provided");  
        }


        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            throw new Error('unauthorized user');
        }

 
        const decodeUser = jwt.verify(token, envData.secretKey as string) as JwtPayload;

        if (!decodeUser) {
            throw new Error('unauthorized user')
        }

        const findUser = await sellerModel.findOne({
            email: (decodeUser as JwtPayload).email,
            role : {$eq: 'seller'},
            isDeleted: { $ne: true }
        })

        if (!findUser) {
            throw new Error('unauthorized user')
        }
        req.user = findUser
        next()

    } catch (err: any) {
        next(err);
    }
}