import express from "express";
import cors from "cors";
import healthRoutes from "./routes/health.routes.js";
import productsRoutes from "./routes/products.routes.js";
import { swaggerUi, swaggerSpec } from "./config/swagger.js";
import { corsOptions } from "./config/cors.js";
import { errorHandler } from "./middlewares/error-handler.middleware.js";

const app = express();
const PORT = Number(process.env.PORT ?? 3000);

app.use(cors(corsOptions));
app.use(express.json());
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/", healthRoutes);
app.use("/products", productsRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});