import mongoose from "mongoose";

export class Validators {
  static isMongoId(id: string): Boolean {
    mongoose.isValidObjectId(id);
    return true;
  }
}
