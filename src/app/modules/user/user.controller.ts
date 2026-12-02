import { NextFunction, Request, RequestHandler, Response } from "express";
// import { createUserServices, signUpOtpServices } from "./user.services";
import status from "http-status";
import { catchAsync } from "../../helper/catchAsync";
import userModel from "./user.model";
import { Tuser } from "./user.interface";
import { envData } from "../../config";
import jwt, { JwtPayload } from 'jsonwebtoken'
import { Types } from "mongoose";




export const createUserForStartBusinessController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const checkExistancy = await userModel.findOne({ email: req.body.email });
    if (checkExistancy) {
        throw new Error('user already exists')
    }

    const creatingMainUser = await userModel.create(req.body)
    if (!creatingMainUser) {
        throw new Error('faild to create user')
    }

    const credentials: Partial<Tuser | { userId: Types.ObjectId }> = {
        userName: creatingMainUser.userName,
        email: creatingMainUser.email,
        userId: creatingMainUser?._id
    }
    const accessToken = jwt.sign(credentials, envData.secretKey as string, { expiresIn: '15d' })

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'sign Up successfully',
        token: accessToken
    })

})


export const getSingleUserController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    if (req?.user?.role !== 'admin') {
        throw new Error('unauthorized access')
    }

    const findingUser = await userModel.findById(req?.params?.id)
    if (!findingUser) {
        throw new Error('user not found')
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'user retrived successfully',
        data: findingUser
    })

})

export const getAllUserController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    if (req?.user?.role !== 'admin') {
        throw new Error('unauthorized access')
    }

    const pageNumber: number = parseInt(req?.query?.page as string) || 1
    const limitValue: number = parseInt(req.query?.limit as string) || 10
    const skipValue = (pageNumber - 1) * limitValue
    const queryData: any = {
        isDeleted: { $ne: true },
        _id: { $ne: req.user._id }
    }

    if (req.query.search) {
        const searchRegex = { $regex: req.query.search, $options: 'i' };
        queryData.$or = [
            { fullName: searchRegex },
            { email: searchRegex }
        ];
    }


    const findingUser = await userModel.find(queryData).sort({ createdAt: -1 }).skip(skipValue).limit(limitValue)
    const totalDocument = await userModel.find({}).countDocuments()
    if (!findingUser) {
        throw new Error('user not found')
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'all user retrived successfully',
        data: findingUser,
        meta: {
            totalDocument,
            pageNumber: pageNumber,
            limitValue: limitValue
        }
    })

})

export const deleteUserController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    if (req?.user?.role !== 'admin') {
        throw new Error('unauthorized access')
    }

    const findingUser = await userModel.findByIdAndUpdate(req?.params?.id, { isDeleted: true }, { new: true, runValidators: true, context: 'query' })
    if (!findingUser) {
        throw new Error('faild to deleted user')
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'user deleted successfully',
        data: findingUser
    })

})





