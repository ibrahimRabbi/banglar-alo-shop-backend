import { RequestHandler } from "express";
import { catchAsync } from "../../helper/catchAsync";
import { cartModel } from "./cart.model";
import status from "http-status";
import { inserCartServices } from "./cart.service";

export const addToCartController: RequestHandler = catchAsync(async (req, res, next) => {
 
     const insertingData = await inserCartServices(req)

    if (!insertingData) {
        throw new Error('failed to add item to cart');
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "item added to cart successfully",
        data: insertingData
    });
});


export const removeFromCartController: RequestHandler = catchAsync(async (req, res, next) => {
    const deleting = await cartModel.findByIdAndDelete(req.params.id);

    if (!deleting) {
        throw new Error('failed to remove item from cart');
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "item removed from cart successfully",
        data: deleting
    });
});


export const updateCartController: RequestHandler = catchAsync(async (req, res, next) => {
     
    const updating = await cartModel.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true, context: 'query' }
    );

    if (!updating) {
        throw new Error('failed to update cart item');
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "cart item updated successfully",
        data: updating
    });
});


export const getCartController: RequestHandler = catchAsync(async (req, res, next) => {
    const cartItems = await cartModel.find({ userId: req.user?._id }).populate('productId', 'price title coverImage');

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "cart items retrieved successfully",
        data: cartItems
    });
});
