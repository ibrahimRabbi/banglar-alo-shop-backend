import { Router } from "express";
import {createUserForStartBusinessController, deleteUserController, getAllUserController, getSingleUserController} from "./user.controller";
import { authentication } from "../../middleware/authentication";

export const userRoute = Router()


userRoute.post('/create-user', createUserForStartBusinessController)
userRoute.get('/get-single-user/:id', authentication, getSingleUserController)
userRoute.get('/get-all-user', authentication, getAllUserController)
userRoute.patch('/delete-user/:id', authentication, deleteUserController)

