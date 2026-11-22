import { Schema, model } from "mongoose"
import { Torder, TItem, Tnote } from "./order.interface"



const itemSchema = new Schema<TItem>({
    productId: {
        type: Schema.Types.ObjectId,
        ref: "products",
        required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    size: {
        type: String,
        required: true
    },
    color: {
        type: String,
        required: true
    }
})

const noteSchema = new Schema<Tnote>({
    message: {
        type: String,
        required: true
    },
    date: {
        type: String,
        required: true
    },
    time: {
        type: String,
        required: true
    }
})

const orderSchema = new Schema<Torder>({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "users",
        required: true
    },
    orderId: {
        type: String,
        required: true,
        unique: true
    },
    items: {
        type: [itemSchema],
        required: true
    },
    totalItems: {
        type: Number,
        required: true
    },
    deliverDetails: {
        type: Schema.Types.ObjectId,
        ref: "shippingAddresses",
        required: true
    },
    shippingCharge: {
        type: Number,
        required: true
    },
    subtotal: {
        type: Number,
        required: true
    },
    discount: {
        type: Number,
        default : 0,
    },
    totalAmount: {
        type: Number,
        required: true
    },
    paymentStatus: {
        type: String,
        enum: ["paid", "unpaid"],
        default: "unpaid"
    },
    orderStatus: {
        type: String,
        enum: ["pending", "confirmed", "in-transit", "delivered", "on-hold", "cancelled"],
        default: "pending"
    },
    notes: {
        type: [noteSchema],
        default: []
    }
}, { timestamps: true })

export const Order = model<Torder>("orders", orderSchema)