import { Schema, model } from 'mongoose';
import { Tbanner } from './banner.interface';  

const bannerSchema = new Schema<Tbanner>(
    {
        image: {
            type: String,
            required: [true, 'Banner image is required'],
            trim: true,
        },
        headline: {
            type: String,
            required: [true, 'Banner headline is required'],
            trim: true, 
        },
        title: {
            type: String,
            required: [true, 'Banner title is required'],
            trim: true,
        },
        discription: {
            type: String,
            required: [true, 'Banner description is required'],
            trim: true,
        },
        navigate: {
            type: String,
            required: [true, 'Navigation link is required'],
            trim: true,
        },
    },
    { timestamps: true }  
);

export const Banner = model<Tbanner>('banners', bannerSchema);