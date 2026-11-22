import express from 'express';
import { addToCartController, getCartController, removeFromCartController, updateCartController } from './cart.controller';
import { authentication } from '../../middleware/authentication';
import { get } from 'mongoose';

export const cartRoute = express.Router();

 
cartRoute.post('/add-to-cart', authentication, addToCartController);

cartRoute.get('/get-cart', authentication, getCartController);

// Remove item from cart by id
cartRoute.delete('/:id', authentication, removeFromCartController);

// Update cart item by id
cartRoute.patch('/update-cart/:id', authentication, updateCartController);

 
