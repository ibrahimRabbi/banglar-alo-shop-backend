import { NextFunction, Request, RequestHandler, Response } from "express";
import status from "http-status";
import { catchAsync } from "../../helper/catchAsync";
import {
    createOrderServices,
    getAllOrderServices,
    getSingleOrderServices,
    getUserOrdersServices,
    updateOrderStatusServices,
    updatePaymentStatusServices,
    updateOrderFieldsServices,
    deleteOrderServices,
} from "./order.services";
import { Torder, Tnote } from "./order.interface";
import { Order } from "./order.model";
import { getRouteId } from "../../utils/getRouteId";



export const createOrderController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const order = await createOrderServices(req);

    if (!order) {
        throw new Error('Failed to create order');
    }

    res.status(status.CREATED).json({
        success: true,
        status: status.CREATED,
        message: 'Order created successfully',
        data: order
    });
});


 
//seller order controller
export const getSellerOrderController:RequestHandler = catchAsync(async (req,res,next) => {
    if (req.user?.role !== 'seller') {
        throw new Error('Unauthorized access');
    }

    const sellerId = req.user._id;

    const pageNumber: number = parseInt(req.query?.page as string) || 1;
    const limitValue: number = parseInt(req.query?.limit as string) || 10;
    const skipValue = (pageNumber - 1) * limitValue;
    const search = req.query.search as string | undefined;

    let query: any = {};

    if (search) {
        const searchRegex = { $regex: search, $options: 'i' };
        query.$or = [
            { orderId: searchRegex },
            { orderStatus: searchRegex },
            { paymentStatus: searchRegex }
        ];
    }

    if (search === 'all') {
        query = {}
    }

     
    const filter = { 'items.seller_id': sellerId };

    const [orders, totalDocuments] = await Promise.all([
        Order.find({ ...filter, ...query })
            .sort({ createdAt: -1 })
            .skip(skipValue)
            .limit(limitValue)
            .lean(),
        Order.countDocuments(filter),
    ]);

    // Keep ONLY this seller's items in every order (other sellers' items are removed)
    const sellerOrders = orders.map((order: any) => {
        const myItems = (order.items ?? []).filter(
            (item: any) => String(item.seller_id) === String(sellerId)
        );

        const sellerTotalItems = myItems.reduce((sum: number, item: any) => sum + (item.quantity || 0), 0);
        const sellerSubtotal = myItems.reduce(
            (sum: number, item: any) => sum + (item.productId?.price ?? 0) * (item.quantity || 0),
            0
        );

        return {
            ...order,
            items: myItems,
            totalItems: sellerTotalItems,  
            sellerSubtotal,               
        };
    });

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'All orders retrieved successfully',
        data: sellerOrders,
        meta: {
            totalDocuments: totalDocuments,
            currentPage: pageNumber,
            limitValue: limitValue,
        },
    });
});

export const getSellerSingleOrderController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    if (req.user?.role !== 'seller') {
        throw new Error('Unauthorized access');
    }
    // ── Seller: find the order by its own _id, but return ONLY this seller's items ──
    if (req.user?.role === 'seller') {
        const sellerId = req.user._id;

        // the order must contain at least one item of this seller, otherwise it is "not found"
        const sellerOrder: any = await Order.findOne({
            _id: getRouteId(req),
            'items.seller_id': sellerId,
        })
            .populate('userId', 'userName email')
            .populate('items.productId', 'title coverImage price subCategory')
            .lean();

        if (!sellerOrder) {
            throw new Error('Order not found');
        }

        // remove every item that belongs to another seller
        const myItems = (sellerOrder.items ?? []).filter(
            (item: any) => String(item.seller_id) === String(sellerId)
        );

        const sellerTotalItems = myItems.reduce((sum: number, item: any) => sum + (item.quantity || 0), 0);
        const sellerSubtotal = myItems.reduce(
            (sum: number, item: any) => sum + (item.productId?.price ?? 0) * (item.quantity || 0),
            0
        );

        return res.status(status.OK).json({
            success: true,
            status: status.OK,
            message: 'Order retrieved successfully',
            data: {
                ...sellerOrder,
                items: myItems,
                totalItems: sellerTotalItems,  
                sellerSubtotal,              
            },
        });
    }

    // ── Everyone else: same behaviour as before ──
    const order = await getSingleOrderServices(getRouteId(req));

    if (!order) {
        throw new Error('Order not found');
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'Order retrieved successfully',
        data: order,
    });
});

// Get all orders (Admin only)
export const getAllOrderController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    if (req.user?.role !== 'admin') {
        throw new Error('Unauthorized access');
    }

    const pageNumber: number = parseInt(req?.query?.page as string) || 1;
    const limitValue: number = parseInt(req.query?.limit as string) || 10;
    const search = req.query.search as string | undefined;

    const result = await getAllOrderServices(pageNumber, limitValue, search);

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'All orders retrieved successfully',
        data: result.orders,
        meta: {
            totalDocuments: result.totalDocuments,
            currentPage: result.currentPage,
            limitValue: result.limitValue
        }
    });
});

// Get single order by ID (Admin only)
export const getSingleOrderController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    if (req.user?.role !== 'admin') {
        throw new Error('Unauthorized access. Admin only.');
    }

    const order = await getSingleOrderServices(getRouteId(req));

    if (!order) {
        throw new Error('Order not found');
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'Order retrieved successfully',
        data: order
    });
});

// Get user's own orders
export const getUserOrdersController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const orders = await getUserOrdersServices(req);

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'User orders retrieved successfully',
        data: orders
    });
});

// Update order status (Admin only)
export const updateOrderStatusController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    if (req.user?.role !== 'admin') {
        throw new Error('Unauthorized access');
    }

    const { status: orderStatus } = req.body;

    if (!orderStatus) {
        throw new Error('Order status is required');
    }

    const validStatuses = ["pending", "confirmed", "in-transit", "delivered", "on-hold", "cancelled"]
    if (!validStatuses.includes(orderStatus)) {
        throw new Error('Invalid order status');
    }

    const updatedOrder = await updateOrderStatusServices(getRouteId(req), orderStatus,);

    if (!updatedOrder) {
        throw new Error('Failed to update order status');
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'Order status updated successfully',
        data: updatedOrder
    });
});

// Update payment status (Admin only)
export const updatePaymentStatusController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    if (req.user?.role !== 'admin') {
        throw new Error('Unauthorized access. Admin only.');
    }

    const { paymentStatus } = req.body;

    if (!paymentStatus) {
        throw new Error('Payment status is required');
    }

    if (!['paid', 'unpaid'].includes(paymentStatus)) {
        throw new Error('Invalid payment status. Must be "paid" or "unpaid"');
    }

    const updatedOrder = await updatePaymentStatusServices(getRouteId(req), paymentStatus);

    if (!updatedOrder) {
        throw new Error('Failed to update payment status');
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'Payment status updated successfully',
        data: updatedOrder
    });
});

// Update any field on order document (Admin only)
export const updateOrderFieldsController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    if (req.user?.role !== 'admin') {
        throw new Error('Unauthorized access. Admin only.');
    }
    

    const updateData = req.body;

    if (!updateData || Object.keys(updateData).length === 0) {
        throw new Error('No data provided for update');
    }

    const updatedOrder = await updateOrderFieldsServices(getRouteId(req), updateData);

    if (!updatedOrder) {
        throw new Error('Failed to update order');
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'Order updated successfully',
        data: updatedOrder
    });
});

// Add note to order (Admin only)
export const addNoteToOrderController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    if (req.user?.role !== 'admin') {
        throw new Error('Unauthorized access. Admin only.');
    }

    const data: Tnote = {
        ...req.body,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString()
    }
 
    const updatedOrder = await Order.findByIdAndUpdate(
        getRouteId(req),
        { $push: { notes: data } },
        { new: true, runValidators: true }
    );

    if (!updatedOrder) {
        throw new Error(' faild to add notes')
    }


    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'Note added to order successfully',
        data: updatedOrder
    });
});

// Delete order (Admin only)
export const deleteOrderController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    if (req.user?.role !== 'admin') {
        throw new Error('Unauthorized access. Admin only.');
    }

    const deletedOrder = await deleteOrderServices(getRouteId(req));

    if (!deletedOrder) {
        throw new Error('Failed to delete order');
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'Order deleted successfully',
        data: deletedOrder
    });
});
