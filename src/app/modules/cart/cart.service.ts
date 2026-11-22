 
import { Request } from "express";
import { productModel } from "../products/product.model";
import { Tcart } from "./cart.interface";
import { cartModel } from "./cart.model";


export const inserCartServices = async (req:Request) => {
    
    const checkExistancy = await cartModel.findOne({
        $and: [
            { userId: req.user?._id },
            { productId: req.body.productId },
            { color: req.body.color },
            { size: req.body.size }
        ]
    })
    const findingMainSource: any = await productModel.findById(req.body.productId)
    const stock = findingMainSource.stock

    if (req.body.quantity > stock) {
        throw new Error('insufficient Quantity please reduce your quantity')
    }

    if (checkExistancy) {
        const totalQuantity = checkExistancy.quantity + req.body.quantity
        if (totalQuantity > stock) {
            throw new Error('you have enough item in the cart')
        } else {
            const updating = await cartModel.findOneAndUpdate(checkExistancy._id, { quantity: checkExistancy.quantity + req.body.quantity }, { new: true })
            return updating
        }
    } else {
        const inserting = await cartModel.create({...req.body, userId:req?.user?._id})
        return inserting
    }
}