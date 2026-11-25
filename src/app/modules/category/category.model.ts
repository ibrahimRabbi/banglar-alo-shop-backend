
import mongoose, { Document, Schema } from "mongoose";
import { Demography, ICategory } from "./category.interface";

export interface ICategoryDocument extends Document {
  demography: Demography;
  category: string;
  label: string;
  image: string;
  data: ICategory;
}

const validateCategoryData = (data: Record<string, any>): boolean => {
  const entries = Object.entries(data ?? {});

  if (entries.length === 0) return false;

  return entries.every(
    ([key, value]) =>
      key.trim() !== "" &&
      Array.isArray(value) &&
      value.length > 0 &&
      value.every(
        (item) => typeof item === "string" && item.trim() !== ""
      )
  );
};

const CategorySchema = new Schema<ICategoryDocument>(
  {
    demography: {
      type: String,
      required: true,
      enum: ["mens", "womens", "kids", "general"],
    },

    category: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    label: {
      type: String,
      required: true,
      trim: true,
    },

    image: {
      type: String,
      required: true,
      trim: true,
    },

    data: {
      type: Schema.Types.Mixed,
      required: true,
      validate: {
        validator: validateCategoryData,
        message:
          "Each subcategory must have a non-empty array of strings.",
      },
    },
  },
  { timestamps: true }
);

export default mongoose.model<ICategoryDocument>(
  "categories",
  CategorySchema
);
