import { Router } from "express";
import {adminSignInController, changePasswordController, checkEmailController, forgetPasswordController, getMyProfileController, overViewController,  resetPasswordController,  singleImageUploadController, updateProfileController, verifyOtpController} from "./auth.controller";
import { authentication } from "../../middleware/authentication";
import { placeFile } from "../../helper/fileParser";


export const authRoute = Router()

authRoute.post('/check-email', checkEmailController)
authRoute.post('/admin-sign-in', adminSignInController)
 
authRoute.post('/forget-password',forgetPasswordController)
authRoute.post('/verify-otp',verifyOtpController)
authRoute.patch('/reset-password',resetPasswordController)
authRoute.get('/get-my-profile', authentication, getMyProfileController)
authRoute.patch('/update-profile', authentication, updateProfileController)
authRoute.patch('/change-password', authentication, changePasswordController)
authRoute.post('/upload-image', placeFile.single('image'), authentication, singleImageUploadController)
authRoute.get('/state', authentication, overViewController )
 
