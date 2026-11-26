import { Router } from "express";
import { createProductController, deleteProductController, getAllProductController, getFeaturesProductController, getMegaOfferProductController, getSingleProductController, searchProductController, updateProductController } from "./product.controller";
import { authentication } from "../../middleware/authentication";

export const productRoute = Router()

productRoute.post('/create', authentication, createProductController)
productRoute.get('/get-product', getAllProductController)
productRoute.get('/search-product', searchProductController)
productRoute.get('/features-product', getFeaturesProductController)
productRoute.get('/mega-offer', getMegaOfferProductController)
productRoute.get('/get-single-product/:id', getSingleProductController)
productRoute.patch('/update-product/:id', authentication, updateProductController)
productRoute.delete('/delete-product/:id', authentication, deleteProductController)