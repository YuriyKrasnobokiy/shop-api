import type { Request, Response } from "express";
import {
  createProduct,
  deleteProductById,
  getOneProductById,
  getProductsList as getProductsListService,
  updateProductById,
} from "../services/products.service.js";
import type { ProductIdParams, ProductQueryParams } from "../types/product.js";
import { isProductCategoryId } from "../utils/product-category.js";
import { parseQueryNumber } from "../utils/query-number.js";

/*
 * Express 5 automatically forwards rejected promises from async route handlers
 * to the global error-handling middleware.
 *
 * Therefore, local try/catch blocks are unnecessary unless specific
 * error handling or recovery logic is required.
 *
 * All unhandled errors, including AppError, are handled by errorHandler.
 */

export const getProductsList = async (req: Request, res: Response) => {
  const offset = parseQueryNumber(req.query.offset, 0);
  const limit = parseQueryNumber(req.query.limit, 10, 1);
  const rawCategoryId =
    typeof req.query.category === "string" && req.query.category.trim().length
      ? Number(req.query.category)
      : undefined;
  const search =
    typeof req.query.search === "string" && req.query.search.trim().length
      ? req.query.search.trim()
      : undefined;
  const sort =
    typeof req.query.sort === "string" &&
    (req.query.sort === "asc" || req.query.sort === "desc")
      ? req.query.sort
      : undefined;
  const sortBy =
    typeof req.query.sortBy === "string" &&
    (req.query.sortBy === "price" || req.query.sortBy === "band")
      ? req.query.sortBy
      : undefined;

  const params: ProductQueryParams = {
    offset,
    limit,
    search,
    categoryId:
      rawCategoryId !== undefined && isProductCategoryId(rawCategoryId)
        ? rawCategoryId
        : undefined,
    sort,
    sortBy,
  };

  const result = await getProductsListService(params);
  res.status(200).json(result);
};

// Get a single product by ID

export const getProductById = async (req: Request<ProductIdParams>, res: Response) => {
  const id = req.params.id;

  const result = await getOneProductById(id);

  if (!result) {
    return res.status(404).json({
      error: "Product not found",
    });
  }
  res.status(200).json(result);
};

export const createNewProduct = async (req: Request, res: Response) => {
  const productData = req.body;

  const newProduct = await createProduct(productData);
  res.status(201).json(newProduct);
};

export const editProductById = async (req: Request<ProductIdParams>, res: Response) => {
  const id = req.params.id;
  const productData = req.body;
  const updatedProduct = await updateProductById(id, productData);
  res.status(200).json(updatedProduct);
};

export const removeProductById = async (req: Request<ProductIdParams>, res: Response) => {
  const id = req.params.id;
  await deleteProductById(id);
  res.status(200).json({
    message: `Product with id ${id} has been deleted successfully`,
  });
};
