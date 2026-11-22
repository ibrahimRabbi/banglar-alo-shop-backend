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
    deleteOrderController
} from "./order.controller";

export const orderRoute = Router();


// Protected routes (authentication required)
orderRoute.use(authentication);

 
orderRoute.post('/create', createOrderController);
orderRoute.get('/my-orders', getUserOrdersController);

// Admin only routes
orderRoute.get('/', getAllOrderController); 
orderRoute.get('/:id', getSingleOrderController);  
orderRoute.patch('/update-status/:id', updateOrderStatusController); 
orderRoute.patch('/update-payment-status/:id', updatePaymentStatusController); 
orderRoute.patch('/update-order/:id', updateOrderFieldsController);  
orderRoute.post('/:id/note', addNoteToOrderController);  
orderRoute.delete('/:id', deleteOrderController); 
