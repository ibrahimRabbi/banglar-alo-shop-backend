import { envData } from "../../config";
import { Tseller } from "./seller.interface";
import { sellerModel } from "./seller.model";
import jwt from "jsonwebtoken";
import bcrypt from 'bcrypt';

export const sellerSignInService = async (payload: Partial<Tseller>) => {
    const checkExistancy = await sellerModel.findOne({
        email: payload.email,
    }).select('+password');

    if (!checkExistancy) {
        throw new Error('Seller does not exist');
    }

    if (checkExistancy.isDeleted) {
        throw new Error(
            'Unauthorized seller, your account has been suspended. Please contact support.'
        );
    }

    if (!payload.password) {
        throw new Error('Password is required');
    }

    
    const isPasswordMatched = await bcrypt.compare(
        payload.password,
        checkExistancy.password
    );

    if (!isPasswordMatched) {
        throw new Error('Invalid password');
    }

    const credentials = {
        userId: checkExistancy._id,
        email: checkExistancy.email,
        storeName: checkExistancy.storeName,
        role: checkExistancy.role,
    };

    const accessToken = jwt.sign(
        credentials,
        envData.secretKey as string,
        { expiresIn: '12d' }
    );

    return accessToken;
};