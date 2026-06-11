import { Router } from "express";
import { CategoryController } from "./controller";
import { AuthMiddleware } from "../middlewares/auth.middleware";
import { CategoryService } from "../services/category.service";

export class CategoryRoutes {
  static get routes(): Router {
    const router = Router();
    const controller = new CategoryController(new CategoryService());

    // Definir las rutas
    router.get("/", controller.getAllCategories);
    router.get("/:id", controller.getCategory);
    router.post("/", [AuthMiddleware.validateJWT], controller.createCategory);
    router.put("/:id", [AuthMiddleware.validateJWT], controller.updateCategory);
    router.delete(
      "/:id",
      [AuthMiddleware.validateJWT],
      controller.deleteCategory,
    );

    return router;
  }
}
