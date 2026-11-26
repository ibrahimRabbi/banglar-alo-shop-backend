import { Types } from "mongoose";


export type Tsize = {
  size: string;
  stock: number;
};

export type Tvariant = {
  color: string;
  sizes: Tsize[];
  images: string[];
};

export type Tproduct = {
  shop_id: Types.ObjectId;
  title: string;
  price: number;
  previous_price : number;
  description: string;
  materials: string[];
  details: string[];
  careGuide: string;
  deliveryInfo: string;
  demography: string;
  type: string;
  category: string;
  subCategory: string;
  variants: Tvariant[];
  coverImage: string;
  sizeGuide: string;
  listing: string[];
  rating: number;
  reviewsCount: number;
  badge: string;
};



