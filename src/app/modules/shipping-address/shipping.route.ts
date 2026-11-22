import { Router } from "express";
import { createShippingDetailsController, deleteShippingDetailsController, getShippingDetailsController } from "./shipping.controller";
import { authentication } from "../../middleware/authentication";
 

export const shippingDetailsRoute = Router()

shippingDetailsRoute.post('/create-details', authentication, createShippingDetailsController)
shippingDetailsRoute.get('/get-details', authentication,  getShippingDetailsController)
shippingDetailsRoute.delete('/delete-details/:id', authentication,  deleteShippingDetailsController)