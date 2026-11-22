import { Router } from "express";
import {createUserForStartBusinessController, deleteUserController, getAllUserController, getSavedProductController, getSingleUserController, removeSavedProductController, savedProductsController} from "./user.controller";
import { authentication } from "../../middleware/authentication";

export const userRoute = Router()


userRoute.post('/create-user', createUserForStartBusinessController)
// userRoute.post('/verify-sign-up', verifySignUpController)
userRoute.patch('/saved-products', authentication, savedProductsController)
userRoute.patch('/remove-saved-products', authentication, removeSavedProductController)
userRoute.get('/get-saved-products', authentication, getSavedProductController)
userRoute.get('/get-single-user/:id', authentication, getSingleUserController)
userRoute.get('/get-all-user', authentication, getAllUserController)
userRoute.patch('/delete-user/:id', authentication, deleteUserController)

