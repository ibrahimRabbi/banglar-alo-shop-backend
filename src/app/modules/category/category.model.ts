 
import mongoose, { Document, Schema } from "mongoose";
import { Demography, ICategory } from "./category.interface";

export interface ICategoryDocument extends Document {
  demography: Demography;
  label: string;
  image: string;
  categories: ICategory;
}

const RESERVED_KEYS = ["label", "image"];

 
const validateCategories = (categories: Record<string, any>): boolean => {
  const items = Object.values(categories ?? {});
  if (items.length === 0) return false;

  return items.every(
    (cat: any) =>
      typeof cat?.label === "string" && cat.label.trim() !== "" &&
      typeof cat?.image === "string" && cat.image.trim() !== "" &&
      Object.entries(cat).every(
        ([key, val]) =>
          RESERVED_KEYS.includes(key) ||
          (Array.isArray(val) && val.every((t) => typeof t === "string"))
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
    label: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    categories: {
      type: Schema.Types.Mixed,
      required: true,
      validate: {
        validator: validateCategories,
        message:
          "Each category needs a label and image, and every other key must be an array of strings.",
      },
    },
  },
  { timestamps: true }
);

export default mongoose.model<ICategoryDocument>("categories", CategorySchema);