import { Request, Response, NextFunction, RequestHandler } from 'express';
import status from 'http-status';
import jwt from 'jsonwebtoken';
import { catchAsync } from '../../helper/catchAsync';
import { sellerModel } from './seller.model';
import { envData } from '../../config';
import { sellerSignInService } from './seller.services';
 
 

export const createSellerController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const checkExistancy = await sellerModel.findOne({ email: req.body.email });
    if (checkExistancy) {
        throw new Error('seller already exists with this email');
    }

    const creatingSeller = await sellerModel.create(req.body);
    if (!creatingSeller) {
        throw new Error('failed to create seller');
    }

    const credentials = {
        userId: creatingSeller._id,
        email: creatingSeller.email,
        storeName: creatingSeller.storeName,
        role: creatingSeller.role,
    };
    const accessToken = jwt.sign(credentials, envData.secretKey as string, { expiresIn: '15d' });

     
    const { password: _password, ...sellerData } = creatingSeller.toObject();

    res.status(status.CREATED).json({
        success: true,
        status: status.CREATED,
        message: 'Seller account created successfully',
        data: sellerData,
        token: accessToken,
    });
});

export const getMyProfileController: RequestHandler = catchAsync(async (req, res, next) => {

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'profile retrived successfully',
        data: req.user
    })

})


export const sellerSignInController: RequestHandler = catchAsync(async (req, res) => {
    
    if (!req.body?.password || !req.body?.email) {
        throw new Error('password and email are required to login')
    }
    const signin = await sellerSignInService(req.body);

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "sign in successfully",
        token: signin
    });
})