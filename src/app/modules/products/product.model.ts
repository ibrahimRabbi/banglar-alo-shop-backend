import mongoose, { Schema } from 'mongoose';
import { Tproduct, Tsize, Tvariant } from './product.interface';



const sizeSchema = new Schema<Tsize>({
  size: {
    type: String,
    required: [true, 'Size is required'],
    trim: true,
    minlength: [1, 'Size must be at least 1 character'],
    maxlength: [100, 'Size cannot exceed 100 characters'],
  },
  stock: {
    type: Number,
    required: [true, 'Stock is required'],
    min: [0, 'Stock cannot be negative'],
    validate: {
      validator: Number.isInteger,
      message: 'Stock must be an integer',
    },
  },
});



const variantSchema = new Schema<Tvariant>({
  color: {
    type: String,
    required: [true, 'Color is required'],
    trim: true,
    minlength: [2, 'Color must be at least 2 characters'],
    maxlength: [50, 'Color cannot exceed 50 characters'],
  },
  colorHex: {
    type:String,
    default : ''
  },
  sizes: {
    type: [sizeSchema],
    required: [true, 'Sizes are required'],
    validate: {
      validator: function (sizes: Tsize[]) {
        return sizes.length > 0;
      },
      message: 'At least one size must be provided',
    },
  },
  images: {
    type: [String],
    required: [true, 'Images are required'],
    validate: [
      {
        validator: function (images: string[]) {
          return images.length > 0;
        },
        message: 'At least one image must be provided',
      },
      {
        validator: function (images: string[]) {
          return images.every(img => {
            try {
              new URL(img);
              return true;
            } catch {
              return false;
            }
          });
        },
        message: 'All images must be valid URLs',
      },
    ],
  },
});


const productSchema = new Schema<Tproduct>(
  {
    seller_id: { type: Schema.Types.ObjectId, ref: 'sellers', requierd:true},
    title: {
      type: String,
      required: [true, 'Product title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
      validate: {
        validator: function (price: number) {
          return price > 0;
        },
        message: 'Price must be greater than 0',
      },
    },
    previous_price: {
      type: Number,
      required: false,
      min: [0, 'Previous price cannot be negative'],
      validate: {
        validator: function (previous_price: number) {
          return previous_price >= 0;
        }
      },
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      minlength: [50, 'Description must be at least 10 characters'],
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    materials: {
      type: [String],
      required: [true, 'Materials are required'],
      validate: {
        validator: function (materials: string[]) {
          return materials.length > 0 && materials.every(m => m.trim().length > 0);
        },
        message: 'At least one material must be provided and materials cannot be empty',
      },
    },
    details: {
      type: [String],
      required: [true, 'Details are required'],
      validate: {
        validator: function (details: string[]) {
          return details.length > 0 && details.every(d => d.trim().length > 0);
        },
        message: 'At least one detail must be provided and details cannot be empty',
      },
    },
    careGuide: {
      type: String,
      required: [true, 'Care guide is required'],
      trim: true,
      minlength: [10, 'Care guide must be at least 10 characters'],
      maxlength: [1000, 'Care guide cannot exceed 1000 characters'],
    },
    deliveryInfo: {
      type: String,
      required: [true, 'Delivery info is required'],
      trim: true,
      minlength: [10, 'Delivery info must be at least 10 characters'],
      maxlength: [500, 'Delivery info cannot exceed 500 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
      lowercase: true,
    },
    subCategory: {
      type: String,
      required: [true, 'Sub-category is required'],
      trim: true,
      lowercase: true,
      minlength: [2, 'Sub-category must be at least 2 characters'],
      maxlength: [50, 'Sub-category cannot exceed 50 characters'],
    },
    demography: {
      type: String,
      required: [true, 'Demography is required'],
      trim: true,
      lowercase: true,
      enum: {
        values: ['mens', 'womens', 'unisex', 'kids', "general", 'others'],
        message: '{VALUE} is not a valid demography',
      }
    },
    type: {
      type: String,
      required: [true, 'Type is required'],
      trim: true,
      lowercase: true,
      
    },
    variants: {
      type: [variantSchema],
      required: [true, 'Variants are required'],
      validate: {
        validator: function (variants: Tvariant[]) {
          return variants.length > 0;
        },
        message: 'At least one variant must be provided',
      },
    },
    coverImage: {
      type: String,
      required: [true, 'coverImage is required'],
      validate: {
        validator: function (coverImage: string) {
          try {
            new URL(coverImage);
            return true;
          } catch {
            return false;
          }
        },
        message: 'coverImage must be a valid URL',
      },
    },
    sizeGuide: {
      type: String,
      validate: {
        validator: function (sizeGuide: string) {
          try {
            new URL(sizeGuide);
            return true;
          } catch {
            return false;
          }
        },
        message: 'size guide must be a valid URL',
      },
    },
    
   listing: {
  type: [{
    type: String,
    enum: [
      'features',
      'mega-offer',
      'standard',
      'new-arrival',
      'best-seller',
      'limited-edition',
      'exclusive',
      'clearance',
      'seasonal',
      'trending',
      'staff-pick',
      'customer-favorite',
      'back-in-stock',
      'pre-order',
    ],
  }],
     default: [],
  index: true,
},
    rating: {type:Number, default:0},
    reviewsCount: { type: Number, default: 0 },
    badge: { type: String, default: '' },
    isApproved: { type: Boolean, default: false, index: true },
    isDeleted: { type: Boolean, default: false, index: true },
  },
  { timestamps: true, }
);

 

// Indexes for better query performance
productSchema.index({ title: 'text', description: 'text' });
productSchema.index({ category: 1, subCategory: 1 });
productSchema.index({ price: 1 });

// Create and export the model
export const productModel = mongoose.model<Tproduct>('products', productSchema);