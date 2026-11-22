import mongoose, { Schema } from 'mongoose';
import { TShippingAddress } from './shipping.interface';
import { districts } from '../../utils/Data';

const shippingAddressSchema = new Schema<TShippingAddress>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      required: [true, 'User ID is required'],
      ref: 'users',
    },
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [3, 'Name must be at least 3 characters'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    phoneNumber: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      validate: {
        validator: function (number: string) {
          // Bangladeshi phone number validation
          // Supports formats: +8801XXXXXXXXX, 8801XXXXXXXXX, 01XXXXXXXXX, 1XXXXXXXXX
          const bangladeshiPhoneRegex = /^(?:\+88|88)?01[3-9]\d{8}$/;
          return bangladeshiPhoneRegex.test(number);
        },
        message: 'Please provide a valid Bangladeshi phone number (e.g., +8801XXXXXXXXX, 01XXXXXXXXX)',
      },
    },
    district: {
      type: String,
      required: [true, 'District is required'],
      enum : {
        values : districts,
        message : `VALUE is not valid district name`
      }
    },
    address: {
      type: String,
      required: [true, 'Address is required'],
      trim: true,
      minlength: [10, 'Address must be at least 10 characters'],
      maxlength: [500, 'Address cannot exceed 500 characters'],
    },
    additionalInstruction: {
      type: String,
      trim: true,
      maxlength: [500, 'Additional information cannot exceed 500 characters'],
      default: '',
    },
  },
  { timestamps: true }
);

// Index for better query performance
shippingAddressSchema.index({ userId: 1 });

// Create and export the model
export const shippingModel = mongoose.model<TShippingAddress>('shippingAddresses', shippingAddressSchema);
