import { Router } from "express";
import { createNewProduct, editProductById, getProductById, getProductsList, removeProductById } from "../controllers/products.controller.js";
import { getAllProductCategories } from "../controllers/categories.controller.js";
import { validateBody } from "../middlewares/validate-body.middleware.js";
import { createProductSchema } from "../schemas/product.schema.js";


const router = Router();

router.get("/", getProductsList);
router.post("/", validateBody(createProductSchema), createNewProduct);
router.get("/categories", getAllProductCategories);
router.get("/:id", getProductById);
router.put("/:id", validateBody(createProductSchema), editProductById);
router.delete("/:id", removeProductById);

export default router;
