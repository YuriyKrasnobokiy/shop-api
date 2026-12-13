import { Router } from "express";
import { createNewProduct, editProductById, getProductById, getProductsList, removeProductById } from "../controllers/products.controller.js";
import { getAllProductCategories } from "../controllers/categories.controller.js";
import { validateBody } from "../middlewares/validate-body.middleware.js";
import { createProductSchema } from "../schemas/product.schema.js";
import { validateId } from "../middlewares/validate-id.middleware.js";


const router = Router();

router.get("/", getProductsList);
router.post("/", validateBody(createProductSchema), createNewProduct);
router.get("/categories", getAllProductCategories);
router.get("/:id", validateId, getProductById);
router.put("/:id", validateId, validateBody(createProductSchema), editProductById);
router.delete("/:id", validateId, removeProductById);

export default router;
