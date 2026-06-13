import fs from "fs";
import path from "path";
import { Request, Response } from "express";

export class ImageController {
  constructor() {}

  getImage = (req: Request, res: Response) => {
    const { type = "", id = "" } = req.params;
    const imagePath = path.resolve(process.cwd(), `uploads/${type}/${id}`);

    if (!fs.existsSync(imagePath)) {
      return res.status(404).send("Image not found");
    }

    res.sendFile(imagePath);
  };
}
