import { Schema, model, Model } from 'mongoose';
import bcrypt from 'bcrypt';
import { Tseller } from './seller.interface';


interface TsellerMethods {
    comparePassword(candidate: string): Promise<boolean>;
}
type SellerModel = Model<Tseller, {}, TsellerMethods>;

const sellerSchema = new Schema<Tseller, SellerModel, TsellerMethods>(
    {
        storeName: {
            type: String,
            required: [true, 'Store name is required'],
            trim: true,
            minlength: [2, 'Store name must be at least 2 characters'],
        },
        ownerName: {
            type: String,
            required: [true, 'Owner name is required'],
            trim: true,
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, 'Enter a valid email address'],
        },
        phone: {
            type: String,
            required: [true, 'Phone number is required'],
            trim: true,
            match: [/^01[3-9]\d{8}$/, 'Enter a valid 11-digit Bangladeshi phone number'],
        },
        category: {
            type: String,
            required: [true, 'Category is required'],
            trim: true,
        },
        address: {
            type: String,
            required: [true, 'Address is required'],
            trim: true,
        },
        websiteUrl: {
            type: String,
            trim: true,
            default: '',
        },
        password: {
            type: String,
            required: [true, 'Password is required'],
            minlength: [6, 'Password must be at least 6 characters'],
            select: false,
        },
        role: {
            type: String,
            default: 'seller'
        },
        isDeleted: {
            type: Boolean,
            default: false,
        },
    },
    { timestamps: true }
);

sellerSchema.pre('save', async function () {
    if (!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, 10);
});

 
sellerSchema.methods.comparePassword = function (candidate: string) {
    return bcrypt.compare(candidate, this.password);
};

export const sellerModel = model<Tseller, SellerModel>('sellers', sellerSchema);