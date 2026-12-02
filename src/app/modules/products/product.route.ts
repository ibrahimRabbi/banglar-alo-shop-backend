import { Router } from "express";
import { createProductController, deleteProductController, getAllProductController, getFeaturesProductController, getMegaOfferProductController, getMyProductController, getSingleProductController, searchProductController, updateProductController } from "./product.controller";
import { sellerAuthentication } from "../../middleware/sellerAuthentication";

export const productRoute = Router()

productRoute.post('/create', sellerAuthentication, createProductController)
productRoute.get('/get-product', getAllProductController)
productRoute.get('/get-my-products', sellerAuthentication, getMyProductController)
productRoute.get('/search-product', searchProductController)
productRoute.get('/features-product', getFeaturesProductController)
productRoute.get('/mega-offer', getMegaOfferProductController)
productRoute.get('/get-single-product/:id', getSingleProductController)
productRoute.patch('/update-product/:id', sellerAuthentication, updateProductController)
productRoute.delete('/delete-product/:id', sellerAuthentication, deleteProductController)