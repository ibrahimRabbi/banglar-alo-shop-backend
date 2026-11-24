

export type Demography = "mens" | "womens" | "kids" | "general";

export interface ICategory {
  [categoryName: string]: {
    [subcategoryName: string]: string[];
  };
}

export interface TcategoryData {
  demography: Demography;
  categories: ICategory;
}

 