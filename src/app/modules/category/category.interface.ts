
export type Demography = "mens" | "womens" | "kids" | "general";

export interface ICategory {
  [subcategoryName: string]: string[];
}

export interface TcategoryData {
  demography: Demography;
  category: string;
  label: string;
  image: string;
  data: ICategory;
}
