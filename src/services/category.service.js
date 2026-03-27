import { categoryRepository } from "../repositories/category.repository.js";

const getCategories = async () => {
  return categoryRepository.getAll();
};

export const categoryService = {
  getCategories
};
