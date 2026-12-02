import { Types } from "mongoose"
import { Tcart } from "../cart/cart.interface"
import { TShippingAddress } from "../shipping-address/shipping.interface"

export type TorderDetails = {
    name: string,
    number: string,
    address: string,
    district: string
}

export type TItem = {
    productId: Types.ObjectId,
    seller_id: Types.ObjectId,
    quantity: number,
    size: string,
    color: string
}

export type Tnote = {
    message: string,
    date: string,
    time: string,
}


export type Torder = {
    userId : Types.ObjectId;
    orderId : string;
    items: TItem[];
    totalItems:number;
    deliverDetails: TShippingAddress;
    shippingCharge: number;
    subtotal: number;
    discount: number;
    grossTotal: number;
    paymentType : 'COD' | 'mobail-banking' | 'card'
    paymentStatus: 'paid' | 'unpaid';
    orderStatus: 'pending' | 'confirmed' | 'in-transit' | 'delivered' | 'on-hold' | 'cancelled';
    notes : Tnote[];
}