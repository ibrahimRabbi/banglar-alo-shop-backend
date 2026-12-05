import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../helper/catchAsync";
import status from "http-status";
import { createCategoryServices, deleteCategoryServices, getAllCategoryServices, getSingleCategoryServices, updateCategoryServices } from "./category.services";
 
import { TcategoryData } from "./category.interface";
import { getRouteId } from "../../utils/getRouteId";


 

export const createCategoryController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const data: TcategoryData = {
        ...req?.body,
    }

    const createCategory = await createCategoryServices(data)
    if (!createCategory) {
        throw new Error('faild to create category')
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'category created successfully',
        data: createCategory
    })

})


export const getAllCategoryController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const categories = await getAllCategoryServices()
    if (!categories) {
        throw new Error('categories not found')
    }

    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'all categories retrived successfully',
        data: categories
    })

})

export const getSingleCategoryController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

        const category = await getSingleCategoryServices(
            getRouteId(req)
        );

        if (!category) {
            throw new Error("category not found");
        }

        res.status(status.OK).json({
            success: true,
            status: status.OK,
            message: "category retrived successfully",
            data: category,
        });
    }
);

export const updateCategoryController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

        const category = await updateCategoryServices(
            getRouteId(req),
            req.body
        );

        if (!category) {
            throw new Error("faild to update category");
        }

        res.status(status.OK).json({
            success: true,
            status: status.OK,
            message: "category updated successfully",
            data: category,
        });
    }
);

export const deleteCategoryController = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {

        const category = await deleteCategoryServices(
            getRouteId(req)
        );

        if (!category) {
            throw new Error("faild to delete category");
        }

        res.status(status.OK).json({
            success: true,
            status: status.OK,
            message: "category deleted successfully",
            data: category,
        });
    }
);
