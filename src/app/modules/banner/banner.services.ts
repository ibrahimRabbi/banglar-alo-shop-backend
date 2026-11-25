import { Request } from 'express';
import { Banner } from './banner.model';
 

export const createBannerServices = async (req: Request) => {
    const { image, title, discription, navigate, headline } = req.body;

    if (!image || !title || !discription || !navigate || !headline ) {
        throw new Error('image, title, discription and navigate are required');
    }

    return await Banner.create({ image, title, discription, navigate, headline });
};

export const getAllBannerServices = async (req: Request) => {
    return await Banner.find().sort({ createdAt: -1 });
};