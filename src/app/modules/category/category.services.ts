 
 
import { TcategoryData } from "./category.interface";
import categoryModel from "./category.model";



export const createCategoryServices = async (payload: TcategoryData) => {
    const creating = await categoryModel.create(payload)
    if (!creating) {
        throw new Error('faild to create category')
    }

    return creating
}

export const getAllCategoryServices = async () => {
    const categories = await categoryModel.find().sort({ createdAt: -1 })
    return categories
}

export const getSingleCategoryServices = async (id: string) => {
    const category = await categoryModel.findById(id)
    return category
}

export const updateCategoryServices = async (id: string, payload: Partial<TcategoryData>) => {
    const category = await categoryModel.findByIdAndUpdate(id, payload, { new: true, runValidators: true, context: 'query' })
    return category
}

export const deleteCategoryServices = async (id: string) => {
    const category = await categoryModel.findByIdAndUpdate(id, { isDeleted: true }, { new: true, runValidators: true, context: 'query' })
    return category
}
