import { Router } from "express";
import { authentication } from "../../middleware/authentication";
import {
    createOrderController,
    getAllOrderController,
    getSingleOrderController,
    getUserOrdersController,
    updateOrderStatusController,
    updatePaymentStatusController,
    updateOrderFieldsController,
    addNoteToOrderController,
    deleteOrderController,
    getSellerOrderController,
    getSellerSingleOrderController
} from "./order.controller";
import { sellerAuthentication } from "../../middleware/sellerAuthentication";

export const orderRoute = Router();


 
 

 
orderRoute.post('/create', authentication, createOrderController);
orderRoute.get('/my-orders', authentication, getUserOrdersController);
orderRoute.get('/seller-orders', sellerAuthentication, getSellerOrderController); 
orderRoute.get('/seller-orders/:id', sellerAuthentication, getSellerSingleOrderController);
// Admin only routes
orderRoute.get('/', authentication, getAllOrderController); 
orderRoute.get('/:id', authentication, getSingleOrderController);  
orderRoute.patch('/update-status/:id', updateOrderStatusController); 
orderRoute.patch('/update-payment-status/:id', authentication, updatePaymentStatusController); 
orderRoute.patch('/update-order/:id', authentication, updateOrderFieldsController);  
orderRoute.post('/:id/note', authentication, addNoteToOrderController);  
orderRoute.delete('/:id', authentication, deleteOrderController); 
