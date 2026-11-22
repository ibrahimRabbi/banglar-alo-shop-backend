import { Types } from "mongoose";

export type Tcart = {
    userId :Types.ObjectId;
    productId: Types.ObjectId;
    quantity: number;
    size: string;
    color : string;
};