import { Router } from "express";
import { FileUploadController } from "./controller";
import { FileUploadService } from "../services/file-upload.service";
import { FileUploadMiddleware } from "../middlewares/file-upload.middleware";
import { TypeMiddleware } from "../middlewares/type.middleware";

export class FileUploadRoutes {
  static get routes(): Router {
    const router = Router();
    const controller = new FileUploadController(new FileUploadService());

    router.use(FileUploadMiddleware.containFiles);
    // Cuando el middleware no se usa en el router.post() o similar
    // no se tienen los req.params.type por lo que hay que obtenerlos apartir de la url
    router.use(
      TypeMiddleware.validateType(["users", "categories", "products"]),
    );
    // Definir las rutas
    // api/upload/single/<user|category|product>/
    // api/upload/multiple/<user|category|product>/

    router.post("/single/:type", controller.uploadFile);
    router.post("/multiple/:type", controller.uploadMultipleFile);
    return router;
  }
}
