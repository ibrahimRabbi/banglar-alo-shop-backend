 import nodeMailer from "nodemailer";
import { envData } from "../../config";
import { generateOtpCode } from "../../helper/otpGenarator";
import { Tuser } from "./user.interface";
import userModel from "./user.model";
import jwt, { JwtPayload } from 'jsonwebtoken'
import { templeteString } from "../../helper/emailTemplete";
import { Request } from "express";
import { Types } from "mongoose";
import TempuserModel from "../tempSave/tempSave.model";



// export const createUserServices = async (payload: Tuser) => {

//     const otpCode = generateOtpCode()

//     const checkExistancy = await userModel.findOne({ email: payload.email });
    

//     if (checkExistancy ) {
//         throw new Error('user already exists')
//     }


//     const transporter = nodeMailer.createTransport({
//         service: 'gmail',
//         port: 587,
//         secure: false,
//         auth: {
//             user: envData.email,
//             pass: envData.emailPassword
//         }
//     })

//     const send = await transporter.sendMail({
//         from: {
//             name: 'Gravione',
//             address: envData.email as string
//         },
//         to: payload.email as string,
//         subject: 'Gravione email verification code--Sign Up',
//         text: '',
//         html: templeteString(payload.email, otpCode)
//     })

//     if (!send.response) {
//         throw new Error('faild to send email')
//     }

//     const credentials = {
//         ...payload,
//         otpCode: otpCode
//     }

//     const verificationToken = jwt.sign(credentials, envData.secretKey as string, { expiresIn: '20m' })
//     return verificationToken

// }


// export const signUpOtpServices = async (req: Request) => {

//     try {
//         const authHeader = req?.headers?.authorization;
//         if (!authHeader || !authHeader.startsWith("Bearer ")) {
//             throw new Error("Unauthorized: No token provided");
//         }

//         const token = req.headers.authorization?.split(' ')[1];

//         if (!token) {
//             throw new Error("Unauthorized: No token provided");
//         }
 
        

//         const decodeUser = jwt.verify(token, envData.secretKey as string) as JwtPayload;
         
         

//         if (!decodeUser) {
//             throw new Error('unauthorized user')
//         }

//         if (parseInt(decodeUser?.otpCode) !== parseInt(req.body?.otpCode)) {
//             throw new Error('invalid otp')
//         } 

        
//         const newUserPayload: Partial<Tuser> = {
//             userName: decodeUser?.userName,
//             email: decodeUser?.email,
//             password: decodeUser?.password,
//             isEmailVerified:true
//         }

//         const creatingMainUser = await userModel.create(newUserPayload)
//         if (!creatingMainUser) {
//             throw new Error('faild to create user')
//         }

//         const credentials:Partial<Tuser | { userId: Types.ObjectId }> = {
//             userName: creatingMainUser?.userName,
//             email: creatingMainUser?.email,
//            userId: creatingMainUser?._id  
//         }
           
//         const accessToken = jwt.sign(credentials, envData.secretKey as string, { expiresIn: '12d' })
//         return accessToken;

//     } catch (err: any) {
//         if (err.name === 'TokenExpiredError') {
//             throw new Error("otp code expierd");
//         }

//         throw new Error(err)
//     }





// }




// export const createUserServices = async (payload: Tuser) => {

//     const otpCode = generateOtpCode()

//     const checkExistancy = await userModel.findOne({ email: payload.email });
//     if (checkExistancy ) {
//         throw new Error('user already exists')
//     } 

//     const creating = await TempuserModel.create(payload)
//     if (!creating) {
//         throw new Error('faild to create user')
//     }


//     const transporter = nodeMailer.createTransport({
//         service: 'gmail',
//         port: 587,
//         secure: false,
//         auth: {
//             user: envData.email,
//             pass: envData.emailPassword
//         }
//     })

//     const send = await transporter.sendMail({
//         from: {
//             name: 'Gravione',
//             address: envData.email as string
//         },
//         to: payload.email as string,
//         subject: 'Gravione email verification code--Sign Up',
//         text: '',
//         html: templeteString(payload.email, otpCode)
//     })

//     if (!send.response) {
//         throw new Error('faild to send email')
//     }

//     const credentials = {
//         userId: creating._id,
//         otpCode: otpCode
//     }

//     const verificationToken = jwt.sign(credentials, envData.secretKey as string, { expiresIn: '10m' })
//     return verificationToken

// }


// export const signUpOtpServices = async (req: Request) => {

//     try {
//         const authHeader = req?.headers?.authorization;
//         if (!authHeader || !authHeader.startsWith("Bearer ")) {
//             throw new Error("Unauthorized: No token provided");
//         }

//         const token = req.headers.authorization?.split(' ')[1];

//         if (!token) {
//             throw new Error("Unauthorized: No token provided");
//         }


//         const decodeUser = jwt.verify(token, envData.secretKey as string) as JwtPayload;


//         if (!decodeUser) {
//             throw new Error('unauthorized user')
//         }

         
//         if (parseInt(decodeUser?.otpCode) !== parseInt(req.body?.otpCode)) {
//             throw new Error('invalid otp')
//         }

//         const findTempUser = await TempuserModel.findById(decodeUser?.userId);
//         if (!findTempUser) {
//             throw new Error('temp user not found')
//         }

//         const newUserPayload: Partial<Tuser> = {
//             userName: findTempUser.userName,
//             email: findTempUser.email,
//             password: findTempUser.password,
//             isEmailVerified:true
//         }

//         const creatingMainUser = await userModel.create(newUserPayload)
//         if (!creatingMainUser) {
//             throw new Error('faild to create user')
//         }

//         const deleting = await TempuserModel.findByIdAndDelete(decodeUser?.userId);
//         if (!deleting) {
//             throw new Error('faild to delete temp user')
//         }

//         const credentials:Partial<Tuser|{ userId: Types.ObjectId }> = {
//             userName: creatingMainUser.userName,
//             email: creatingMainUser.email,
//             userId : creatingMainUser?._id
//         }
//         const accessToken = jwt.sign(credentials, envData.secretKey as string, { expiresIn: '12d' })
//         return accessToken;

//     } catch (err: any) {
//         if (err.name === 'TokenExpiredError') {
//             throw new Error("otp code expierd");
//         }

//         throw new Error(err)
//     }





// }