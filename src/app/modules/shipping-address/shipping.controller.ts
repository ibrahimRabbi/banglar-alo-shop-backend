import { RequestHandler } from "express";
import { catchAsync } from "../../helper/catchAsync";
import { shippingModel } from "./shipping.model";
import status from "http-status";

export const createShippingDetailsController: RequestHandler = catchAsync(async (req, res, next) => {

    const checkExistancy = await shippingModel.findOne({
        userId: req?.user?._id,
        fullName: req.body.fullName,
        phoneNumber: req.body.phoneNumber,
        district: req.body.district,
        address: req.body.address
    })

    if (checkExistancy) {
        throw new Error('this details already added')
    }

    const creatingShippingDetails = await shippingModel.create({userId: req?.user?._id, ...req.body })

    if (!creatingShippingDetails) {
        throw new Error('faild to add details')
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "details has been added successfully",
        data: creatingShippingDetails
    });
})

export const getShippingDetailsController: RequestHandler = catchAsync(async (req, res, next) => {

    const gettingShippingDetails = await shippingModel.find({ userId: req?.user?._id })

    if (!gettingShippingDetails) {
        throw new Error('faild to get details')
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "details has been retrived successfully",
        data: gettingShippingDetails
    });
})


export const deleteShippingDetailsController: RequestHandler = catchAsync(async (req, res, next) => {

    const deletingShippingDetails = await shippingModel.findByIdAndDelete(req.params.id)
    if (!deletingShippingDetails) {
        throw new Error('faild to delete details')
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "details has been deleted successfully",
        data: deletingShippingDetails
    });
})