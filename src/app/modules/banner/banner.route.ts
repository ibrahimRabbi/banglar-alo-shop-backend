import { Router } from "express";
import { authentication } from "../../middleware/authentication";
import { createBannerController, getAllBannerController } from "./banner.controller";

export const bannerRouter = Router()


bannerRouter.post('/create-banner', authentication, createBannerController)
bannerRouter.get('/get-banner', getAllBannerController)