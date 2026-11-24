import { Request, Response, NextFunction, RequestHandler } from 'express';
import status from 'http-status';
import { createBannerServices, getAllBannerServices } from './banner.services';
import { catchAsync } from '../../helper/catchAsync';

export const createBannerController : RequestHandler = catchAsync(async (req, res) => {

    if (req.user?.role !== 'admin') {
        throw new Error('unauthorized user')
    }

    const banner = await createBannerServices(req);

    res.status(status.CREATED).json({
        success: true,
        status: status.CREATED,
        message: 'Banner created successfully',
        data: banner
    });
});

export const getAllBannerController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const banners = await getAllBannerServices(req);

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'Banners retrieved successfully',
        data: banners
    });
});