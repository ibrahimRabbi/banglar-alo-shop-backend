import { RequestHandler } from "express";
import { catchAsync } from "../../helper/catchAsync";
import status from "http-status";
import { adminSignInService, forgetPasswordService, resetPasswordServices, updateUserServices, verifyOtpServices } from "./auth.service";
import userModel from "../user/user.model";
import { Tuser } from "../user/user.interface";
import { uploadImage } from "../../helper/imageUploader";
import jwt from 'jsonwebtoken'
import { envData } from "../../config";
import { Order } from "../orders/order.model";
import { productModel } from "../products/product.model";


export const checkEmailController: RequestHandler = catchAsync(async (req, res) => {
    const { email } = req.body

    if (!email || !/\S+@\S+\.\S+/.test(email)) {
        res.status(status.BAD_REQUEST).json({
            success: false,
            status: status.BAD_REQUEST,
            message: 'Valid email is required',
        })
        return
    }

    const existingUser = await userModel.findOne({ email })

    // ── Existing user → token দাও ──────────────────────────────────────────
    if (existingUser) {
        const credentials = {
            name: existingUser.userName,
            email: existingUser.email,
            role: existingUser.role,
        }

        const accessToken = jwt.sign(credentials, envData.secretKey as string, {
            expiresIn: '90d',
        })

        res.status(status.OK).json({
            success: true,
            status: status.OK,
            message: 'Sign in successfully',
            isExist: true,
            token: accessToken,
        })
        return
    }

    // ── New user → create করো, token দাও ──────────────────────────────────
    const newUserData: Partial<Tuser> = {
        email,
        userName: `User_${Math.floor(Math.random() * 10000)}`,
    }

    const newUser = await userModel.create(newUserData)

    const credentials = {
        name: newUser?.userName,
        email: newUser?.email,
        role: newUser?.role,
    }

    const accessToken = jwt.sign(credentials, envData.secretKey as string, {
        expiresIn: '90d',
    })

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'Account created successfully',
        isExist: false,
        token: accessToken,
    })
})

export const adminSignInController: RequestHandler = catchAsync(async (req, res) => {
    if (req.body?.role !== 'admin') {
        throw new Error('unathorized user to sign in admin dashboard')
    }
    if (!req.body?.password) {
        throw new Error('password is requird to login')
    }
    const signin = await adminSignInService(req.body);

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "sign in successfully",
        token: signin
    });
})

export const updateProfileController: RequestHandler = catchAsync(async (req, res, next) => {

    const data: Tuser = {
        ...req.body,
    }

    const updating = await updateUserServices(req, data)

    if (!updating) {
        throw new Error('faild to update profile')
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "profile has been updated",
        data: updating
    });

})


export const getMyProfileController: RequestHandler = catchAsync(async (req, res, next) => {

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'profile retrived successfully',
        data: req.user
    })

})

export const forgetPasswordController: RequestHandler = catchAsync(async (req, res, next) => {

    const verificationToken = await forgetPasswordService(req);

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "we have sent email verification code to your email",
        token: verificationToken
    });

})

export const verifyOtpController: RequestHandler = catchAsync(async (req, res, next) => {

    const token = await verifyOtpServices(req);

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "otp verified successfully",
        token: token
    });

})

export const resetPasswordController: RequestHandler = catchAsync(async (req, res, next) => {

    const resetPassword = await resetPasswordServices(req)

    if (!resetPassword) {
        throw new Error('faild to update password')
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "password has been reset",
        data: resetPassword
    });

})

export const changePasswordController: RequestHandler = catchAsync(async (req, res, next) => {

    const findUser = await userModel.findById(req?.user?._id).select('password')
    if (!findUser) {
        throw new Error('something went erong')
    }

    if (findUser?.password !== req?.body?.currentPassword) {
        throw new Error('invalid current password')
    }

    const updatePassword = await userModel.findByIdAndUpdate(findUser?._id, { password: req?.body?.newPassword }, { new: true, runValidators: true, context: 'query' })
    if (!updatePassword) {
        throw new Error('faild to update password')
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'password has been changed',
        data: updatePassword
    })

})






export const singleImageUploadController: RequestHandler = catchAsync(async (req, res, next) => {

    if (!req.file?.path) {
        throw new Error('please provide an image')
    }

    const imageNamePrefix = `${req?.user?.name}_${Math.random().toString().split('.')[1]}`;
    const imagePath = req.file.path

    const result = await uploadImage(imagePath, `${imageNamePrefix}`);

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'image uploaded successfully',
        data: result.secure_url
    })
});


export const overViewController: RequestHandler = catchAsync(async (req, res, next) => {

    if (req?.user?.role !== 'admin') {
        throw new Error('unauthorized user')
    }
    const [
        totalUser,
        totalOrder,
        totalProduct,
        totalDeliveredOrder,
        totalCanceledOrder,
        totalPendingOrder,
        revenueResult
    ] = await Promise.all([
        userModel.countDocuments({ isDeleted: { $ne: true } }),
        Order.countDocuments(),
        productModel.countDocuments(),
        Order.countDocuments({ orderStatus: 'delivered' }),
        Order.countDocuments({ orderStatus: 'cancelled' }),
        Order.countDocuments({ orderStatus: 'pending' }),
        Order.aggregate([
            { $match: { orderStatus: 'delivered' } },
            {
                $group: {
                    _id: null,
                    totalRevenue: {
                        $sum: { $subtract: ['$subtotal', '$discount'] }
                    }
                }
            }
        ])
    ]);

    const totalRevenue = revenueResult[0]?.totalRevenue ?? 0;

    res.status(200).json({
        success: true,
        data: {
            totalUser,
            totalOrder,
            totalProduct,
            totalDeliveredOrder,
            totalCanceledOrder,
            totalPendingOrder,
            totalRevenue,
            totalReview: 545
        }
    });
});
