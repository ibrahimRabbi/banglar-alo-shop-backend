import { Order } from "./order.model";
import { Torder, Tnote } from "./order.interface";
import { Types } from "mongoose";
import { Request, RequestHandler } from "express";
import generateId from "../../helper/idGenerator";
import { cartModel } from "../cart/cart.model";
import mongoose from "mongoose";
import { productModel } from "../products/product.model";
import { shippingModel } from "../shipping-address/shipping.model";




export const createOrderServices = async (req: Request) => {
    const session = await mongoose.startSession();

    try {
        session.startTransaction();

        const checkingPendingOrder = await Order.findOne({ userId: req.user?._id, orderStatus: 'pending' }).session(session);
        if (checkingPendingOrder) {
            throw new Error('You have a pending order — please wait while it is being approved before placing a new one.');
        }

        const orderData: Partial<Torder> = {
            ...req.body,
            orderId: generateId(),
            userId: req.user._id
        }

        const order = await Order.create([orderData], { session });
        if (!order) {
            throw new Error('failed to create order');
        }

        const deletingCartData = await cartModel.deleteMany(
            { userId: req?.user?._id },
            { session }
        );

        if (!deletingCartData) {
            throw new Error('failed to delete cart');
        }

        await session.commitTransaction();
        session.endSession();

        return order[0];

    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        throw error;
    }
};

// Get all orders (Admin only)
export const getAllOrderServices = async (page: number = 1, limit: number = 10, search?: string) => {
    const skipValue = (page - 1) * limit;
    let query: any = {};

    if (search) {
        const searchRegex = { $regex: search, $options: 'i' };
        query.$or = [
            { orderId: searchRegex },
            { orderStatus: searchRegex },
            { paymentStatus: searchRegex }
        ];
    }

    if (search === 'all') {
        query = {}
    }

    const orders = await Order.find(query)
        .sort({ createdAt: -1 })
        .skip(skipValue)
        .limit(limit)
        .populate('userId', 'userName email')
        .populate('deliverDetails');

    const totalDocuments = await Order.find(query).countDocuments();

    return {
        orders,
        totalDocuments,
        currentPage: page,
        limitValue: limit
    };
};

// Get single order by ID (Admin only)
export const getSingleOrderServices = async (orderId: string) => {
    const order = await Order.findById(orderId)
        .populate('userId', 'fullName email phone')
        .populate('deliverDetails')
        .populate('items.productId', 'title price coverImage subCategory')


    return order;
};

// Get orders by user ID
export const getUserOrdersServices = async (req: Request) => {
    const orders = await Order.find({ userId: req.user?._id })
        .sort({ createdAt: -1 })
        .populate('deliverDetails');

    return orders;
};

// Update order status (Admin only)


export const updateOrderStatusServices = async (
    orderId: string,
    status: "pending" | "confirmed" | "in-transit" | "delivered" | "on-hold" | "cancelled",
) => {
    const updatedOrder = await Order.findByIdAndUpdate(
        orderId,
        { orderStatus: status },
        { new: true, runValidators: true }
    );

    if (!updatedOrder) {
        throw new Error('Failed to update order status');
    }

    if (status === 'confirmed') {
        const reducedStockPromises = updatedOrder.items.map(async (item) => {
            const product = await productModel.findById(item.productId);

            if (!product) {
                throw new Error(`Product not found for item: ${item.productId}`);
            }

            // Color match করে variant খুঁজে বের করো
            const variant = product.variants.find(
                (v: any) => v.color.toLowerCase() === item.color.toLowerCase()
            );

            if (!variant) {
                throw new Error(`Variant not found for color: ${item.color}`);
            }

            // Size match করে সেই size এর stock খুঁজে বের করো
            const sizeEntry = variant.sizes.find(
                (s) => s.size.toLowerCase() === item.size.toLowerCase()
            );

            if (!sizeEntry) {
                throw new Error(`Size not found: ${item.size} in color ${item.color}`);
            }

            const newStock = sizeEntry.stock - item.quantity;

            if (newStock < 0) {
                throw new Error(
                    `Insufficient stock for "${product.title}" - Color: ${item.color}, Size: ${item.size}`
                );
            }

            // ArrayFilter দিয়ে specific nested element update করো
            return productModel.findByIdAndUpdate(
                item.productId,
                {
                    $set: {
                        "variants.$[variant].sizes.$[size].stock": newStock
                    }
                },
                {
                    arrayFilters: [
                        { "variant.color": { $regex: new RegExp(`^${item.color}$`, "i") } },
                        { "size.size": { $regex: new RegExp(`^${item.size}$`, "i") } }
                    ],
                    new: true
                }
            );
        });

        await Promise.all(reducedStockPromises);
    }

    return updatedOrder;
};

// Update payment status (Admin only)
export const updatePaymentStatusServices = async (
    orderId: string,
    paymentStatus: 'paid' | 'unpaid'
) => {
    const updatedOrder = await Order.findByIdAndUpdate(
        orderId,
        { paymentStatus: paymentStatus },
        { new: true, runValidators: true }
    );

    return updatedOrder;
};

// Update any field on order document (Admin only)
export const updateOrderFieldsServices = async (
    orderId: string,
    updateData: Partial<Torder>
) => {
    const allowedFields = [
        'totalQuantity',
        'shippingCharge',
        "subtotal",
        'discount',
        'totalAmount',
        'color',
        'size',
        'totalItems',
        'items',
        'paymentStatus',
        'orderStatus',
        'deliverDetails'
    ];

    const filteredData: any = {};
    Object.keys(updateData).forEach(key => {
        if (allowedFields.includes(key)) {
            filteredData[key] = (updateData as any)[key];
        }
    });
 
    // deliverDetails → shippingAddresses collection directly update
    if (filteredData.deliverDetails) {
        const order = await Order.findById(orderId).select('deliverDetails');
        await shippingModel.findByIdAndUpdate(
            order?.deliverDetails,
            filteredData.deliverDetails,
            { new: true, runValidators: true }
        );
        delete filteredData.deliverDetails;
    }

    // বাকি fields order doc এ update
    if (Object.keys(filteredData).length > 0) {
        const updatedOrder = await Order.findByIdAndUpdate(
            orderId,
            filteredData,
            { new: true, runValidators: true, context: 'query' }
        );
        return updatedOrder;
    }

    return await Order.findById(orderId);
};

;

// Delete order (Admin only)
export const deleteOrderServices = async (orderId: string) => {
    const deletedOrder = await Order.findByIdAndDelete(orderId);
    return deletedOrder;
};
