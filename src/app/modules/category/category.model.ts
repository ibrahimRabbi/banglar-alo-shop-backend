import mongoose, { Document, Schema } from "mongoose";

export interface ICategoryDocument extends Document {
  demography: string;
  categories: Record<string, Record<string, string[]>>;
}

const CategorySchema = new Schema<ICategoryDocument>(
  {
    demography: { type: String, required: true },
    categories: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

export default mongoose.model<ICategoryDocument>("categories", CategorySchema);