import path from "path";
import fs from "fs";
import { UploadedFile } from "express-fileupload";
import { Uuid } from "../../config";
import { CustomError } from "../../domain";

export class FileUploadService {
  constructor(private readonly uuid = Uuid.v4) {}

  private checkFolder(folderPath: string): Boolean {
    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, { recursive: true });
    }
    return true;
  }

  async uploadSingle(
    file: UploadedFile,
    folder: string = "uploads",
    validExtensions: string[] = ["png", "jpg", "jpeg", "gif"],
  ) {
    try {
      const fileExtension = file.mimetype.split("/").at(1);
      if (!fileExtension)
        throw CustomError.badRequest("File extension not found");
      if (!validExtensions.includes(fileExtension))
        throw CustomError.badRequest(
          `Invalid file extension: ${fileExtension}, valid extensions: ${validExtensions.join(", ")}`,
        );

      const destination = path.resolve(process.cwd(), folder);
      const fileName = `${this.uuid()}.${fileExtension}`;

      this.checkFolder(destination);

      file.mv(`${destination}/${fileName}`);

      return fileName;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async uploadMultiple(
    files: UploadedFile[],
    folder: string = "uploads",
    validExtensions: string[] = ["png", "jpg", "jpeg", "gif"],
  ) {
    const filesNames: string[] = await Promise.all(
      files.map((file) => this.uploadSingle(file, folder, validExtensions)),
    );

    return filesNames;
  }
}
