import { Types } from "mongoose"

export type TShippingAddress = {
    userId : Types.ObjectId;
    fullName : string;
    phoneNumber : string;
    district : string;
    address : string;
    additionalInstruction : string
}