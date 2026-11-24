 
export type Demography = "mens" | "womens" | "kids" | "general";

 
export interface ICategoryItem {
  label: string;
  image: string;
  [subcategoryName: string]: string | string[];
}

export interface ICategory {
  [categoryName: string]: ICategoryItem;
}

export interface TcategoryData {
  demography: Demography;
  label: string;
  image: string;
  categories: ICategory;
}