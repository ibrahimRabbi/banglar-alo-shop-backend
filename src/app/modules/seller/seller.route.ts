import { Router } from "express";
import { createSellerController, getMyProfileController, sellerSignInController } from "./seller.controller";
import { sellerAuthentication } from "../../middleware/sellerAuthentication";

export const sellerRouter =  Router();
sellerRouter.post('/create-seller', createSellerController);
sellerRouter.get('/get-my-profile', sellerAuthentication, getMyProfileController)
sellerRouter.post('/sign-in', sellerSignInController);