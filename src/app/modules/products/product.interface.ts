import { Types } from "mongoose";

export type ListingType = 'features' | 'standard' | 'draft' | 'new-arrival' | 'best-seller' | 'limited-edition' | 'exclusive' | 'clearance' | 'seasonal' | 'trending' | 'staff-pick' | 'customer-favorite' | 'back-in-stock' | 'pre-order';

export type Tsize = {
  size: string;
  stock: number;
};

export type Tvariant = {
  color: string;
  colorHex: string;
  sizes: Tsize[];
  images: string[];
};

export type Tproduct = {
  seller_id: Types.ObjectId;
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
  isApproved: boolean;
  isDeleted: boolean;
};



