import { Types } from "mongoose"

export type TShippingAddress = {
    fullName : string;
    phoneNumber : string;
    district : string;
    address : string;
    additionalInstruction : string
}