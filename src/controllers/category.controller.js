import { categoryService } from "../services/category.service.js";

const handleError = (res, error) => {
  if (error.statusCode) {
    return res.status(error.statusCode).json({ message: error.message });
  }

  console.error(error);
  return res.status(500).json({ message: "Error interno del servidor" });
};

const getCategories = async (req, res) => {
  try {
    const data = await categoryService.getCategories();
    return res.json({ data });
  } catch (error) {
    return handleError(res, error);
  }
};

export const methods = {
  getCategories
};
