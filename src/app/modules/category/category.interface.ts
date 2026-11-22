// types/category.types.ts

export type Demography = "mens" | "womens" | "kids";

export interface ICategory {
  [categoryName: string]: {
    [subcategoryName: string]: string[];
  };
}

export interface TcategoryData {
  demography: Demography;
  categories: ICategory;
}

 