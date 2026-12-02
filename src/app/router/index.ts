import { Router } from "express";
import { productRoute } from "../modules/products/product.route";
import { shippingDetailsRoute } from "../modules/shipping-address/shipping.route";
import { cartRoute } from "../modules/cart/cart.route";
import { userRoute } from "../modules/user/user.route";
import { categoryRoute } from "../modules/category/category.route";
import { authRoute } from "../modules/auth/auth.router";
import { orderRoute } from "../modules/orders/order.route";
import { bannerRouter } from "../modules/banner/banner.route";
import { sellerRouter } from "../modules/seller/seller.route";

export const router = Router()

router.use('/product', productRoute)
router.use('/shipping-details', shippingDetailsRoute)
router.use('/cart',  cartRoute)
router.use('/user',  userRoute)
router.use('/auth',  authRoute)
router.use('/category', categoryRoute)
router.use('/order', orderRoute)
router.use('/banner', bannerRouter)
router.use('/seller', sellerRouter)


router.get('/', (req, res) => {
    res.json({ title: 'hello welcome to Gravione server' })
})



