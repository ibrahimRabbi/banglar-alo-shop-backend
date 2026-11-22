import { Router } from "express";
import { createCategoryController, deleteCategoryController, getAllCategoryController, getSingleCategoryController, updateCategoryController } from "./category.controller";
import { authentication } from "../../middleware/authentication";

export const categoryRoute = Router()

categoryRoute.post('/create-category', authentication, createCategoryController)
categoryRoute.get('/get-all-category', getAllCategoryController)
categoryRoute.get('/get-single-category/:id', getSingleCategoryController)
categoryRoute.put('/update-category/:id', authentication, updateCategoryController)
categoryRoute.delete('/delete-category/:id', authentication, deleteCategoryController)
