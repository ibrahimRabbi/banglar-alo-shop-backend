import mongoose, { Schema } from 'mongoose';
import { Tcart } from './cart.interface';

const cartSchema = new Schema<Tcart>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      required: [true, 'User ID is required'],
      ref: 'users',
    },
    productId: {
      type: Schema.Types.ObjectId,
      required: [true, 'Product ID is required'],
      ref: 'products',
    },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [1, 'Quantity must be at least 1'],
      validate: {
        validator: Number.isInteger,
        message: 'Quantity must be an integer',
      },
    },
    size: {
      type: String,
      required: [true, 'Size is required'],
      trim: true,
      
    },
    color: {
      type: String,
      required: [true, 'Color is required'],
      trim: true,
    },
  },
  { timestamps: true, }
);

 
cartSchema.index({ userId: 1, productId: 1 });

 
export const cartModel = mongoose.model<Tcart>('carts', cartSchema);
