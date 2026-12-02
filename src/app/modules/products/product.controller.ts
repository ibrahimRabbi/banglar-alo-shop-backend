import { RequestHandler } from "express";
import { catchAsync } from "../../helper/catchAsync";
import { productModel } from "./product.model";
import status from "http-status";
import { Tproduct } from "./product.interface";




export const createProductController: RequestHandler = catchAsync(async (req, res, next) => {

    if (req?.user?.role !== 'seller') {
        throw new Error('Unauthorized user to create product');
    }
    const data: Partial<Tproduct> = {
        seller_id: req?.user?._id,
        ...req.body,
        isApproved: false,
        isDeleted: false,
    }
    const creating = await productModel.create(data)
    if (!creating) {
        throw new Error('faild to create product')
    }

    res.status(status.CREATED).json({
        success: true,
        status: status.CREATED,
        message: "product created successfully",
        data: creating
    });

})

export const getMyProductController: RequestHandler = catchAsync(async (req, res, next) => {
     
    const pageNumber = Math.max(1, parseInt(req.query.page as string) || 1);
    const limitValue = Math.min(50, Math.max(1, parseInt(req.query.limit as string) || 10));
    const skipValue = (pageNumber - 1) * limitValue;

    const findData =   await productModel.find({ seller_id: req?.user?._id, isDeleted: false })
        .skip(skipValue)
        .limit(limitValue)
        .sort({ createdAt: -1 })
        .select('title price coverImage reviewsCount rating badge category subCategory isApproved')
    
     const totalDocument = await productModel.countDocuments({ seller_id: req?.user?._id, isDeleted: false });

     

     

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "product retrieved successfully",
        data: findData,
        meta: {
            totalDocument,
            pageNumber,
            limitValue
        }
    });
});

export const getAllProductController: RequestHandler = catchAsync(async (req, res, next) => {
    const queryObject: any = { ...req.query };

    const excludeFields = ['page', 'limit', 'sort', 'fields', 'filter'];
    excludeFields.forEach(field => delete queryObject[field]);

    // null string হলে delete করো
    Object.keys(queryObject).forEach(key => {
        if (queryObject[key] === 'null' || queryObject[key] === null || queryObject[key] === undefined) {
            delete queryObject[key];
        }
    });

    const pageNumber: number = parseInt(req.query.page as string) || 1;
    const limitValue: number = parseInt(req.query.limit as string) || 10;
    const skipValue = (pageNumber - 1) * limitValue;

    const isAllNull = Object.keys(queryObject).length === 0;

    // ✅ demography আছে কিন্তু "unisex" না — তাহলে unisex ও include করো
    const requestedDemography = queryObject?.demography;
    const shouldIncludeUnisex =
        requestedDemography &&
        requestedDemography !== 'unisex';

    // ✅ demography কে query থেকে সরিয়ে আলাদা রাখো, বাকি filters রাখো
    const baseQuery: any = { ...queryObject };
    if (shouldIncludeUnisex) {
        delete baseQuery.demography;
    }

    let mongoQuery: any;

    if (shouldIncludeUnisex) {
        // mens/womens/kids দিলে → ওই demography + unisex দুটোই আসবে
        mongoQuery = {
            ...baseQuery,
            isDeleted: { $ne: true },
            demography: { $in: [requestedDemography, 'unisex'] }
        };
    } else {
        mongoQuery = {
            ...queryObject,
            isDeleted: { $ne: true }
        };
    }

    let totalDocument: number;
    let data: any;

    if (req?.query?.filter === 'new-arrival') {
        totalDocument = await productModel.countDocuments({ listing: req?.query?.filter });
        data = await productModel
            .find({ listing: req?.query?.filter })
            .sort({ createdAt: -1 })
            .skip(skipValue)
            .limit(limitValue);

    } else if (isAllNull) {
        totalDocument = await productModel.countDocuments({ isDeleted: { $ne: true } });
        data = await productModel
            .find({ isDeleted: { $ne: true } })
            .sort({ createdAt: -1 })
            .skip(skipValue)
            .limit(limitValue);

    } else {
        totalDocument = await productModel.countDocuments(mongoQuery);
        data = await productModel
            .find(mongoQuery)
            .sort({ createdAt: -1 })
            .skip(skipValue)
            .limit(limitValue);
    }

    if (!data) {
        throw new Error('failed to retrieve product');
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "product retrieved successfully",
        data: data,
        meta: {
            totalDocument,
            pageNumber,
            limitValue
        }
    });
});

export const searchProductController: RequestHandler = catchAsync(async (req, res, next) => {

    const pageNumber = Math.max(1, parseInt(req.query.page as string) || 1);

    const limitValue = Math.min(50, Math.max(1, parseInt(req.query.limit as string) || 10));

    const search = (req.query.search as string || '').trim();

    if (!search) {
        return res.status(status.BAD_REQUEST).json({
            success: false,
            status: status.BAD_REQUEST,
            message: 'Search keyword is required',
            data: [],
            meta: {
                totalDocument: 0,
                pageNumber,
                limitValue,
                totalPages: 0,
            },
        });
    }

    const skipValue = (pageNumber - 1) * limitValue;

    // Escape special regex characters
    const escapedSearch = search.replace(
        /[.*+?^${}()|[\]\\]/g,
        '\\$&'
    );

    const filter = {
        $or: [
            { title: { $regex: escapedSearch, $options: 'i' } },
            { subCategory: { $regex: escapedSearch, $options: 'i' } },
            { category: { $regex: escapedSearch, $options: 'i' } },
            { description: { $regex: escapedSearch, $options: 'i' } },
            { materials: { $regex: escapedSearch, $options: 'i' } },
        ],
    };

    const [data, totalDocument] = await Promise.all([
        productModel
            .find(filter)
            .sort({ createdAt: -1 })
            .skip(skipValue)
            .limit(limitValue)
            .select(
                '_id coverImage title reviewsCount rating badge previous_price price category subCategory'
            ),

        productModel.countDocuments(filter),
    ]);

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'Products retrieved successfully',
        data,
        meta: {
            totalDocument,
            pageNumber,
            limitValue,
            totalPages: Math.ceil(totalDocument / limitValue),
        },
    });
}
);

export const getFeaturesProductController: RequestHandler = catchAsync(async (req, res, next) => {

    const data = await productModel.find({ listing: 'features' }).select('coverImage title reviewsCount rating badge previous_price price category').limit(12)
    if (!data) {
        throw new Error('faild to retrived product')
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "product retrivred successfully",
        data,
    });

})

export const getMegaOfferProductController: RequestHandler = catchAsync(async (req, res, next) => {

    const data = await productModel.find({ badge: 'mega offer' }).select('coverImage title reviewsCount rating badge previous_price price category').limit(12)
    if (!data) {
        throw new Error('faild to retrived product')
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "product retrivred successfully",
        data,
    });

})

export const getSingleProductController: RequestHandler = catchAsync(async (req, res, next) => {

    const creating = await productModel.findById(req?.params?.id)

    if (!creating) {
        throw new Error('faild to retrived product')
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "product retrivred successfully",
        data: creating
    });

})


export const updateProductController: RequestHandler = catchAsync(async (req, res, next) => {
    if (req?.user?.role !== 'seller') {
        throw new Error('Unauthorized user to update product');
    }

    const creating = await productModel.findByIdAndUpdate(req?.params?.id, req?.body, { runValidators: true, new: true, context: 'query' })

    if (!creating) {
        throw new Error('faild to update product')
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "product update successfully",
        data: creating
    });

})

export const deleteProductController: RequestHandler = catchAsync(async (req, res, next) => {
    if (req.user.role !== 'admin' || req.user.role !== 'seller') {
        throw new Error('unauthorized access')
    }

    const deleting = await productModel.findByIdAndDelete(req?.params?.id, { runValidators: true, context: 'query', new: true })
    if (!deleting) {
        throw new Error('faild to delete product')
    }


    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "product deleted successfully",
        data: deleting
    });
})