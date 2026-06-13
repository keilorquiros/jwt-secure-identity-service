import { Validators } from "../../../config";

export class CreateProductDto {
  private constructor(
    public readonly name: string,
    public readonly description: string,
    public readonly price: number,
    public readonly stock: number,
    public readonly isAvailable: number,
    public readonly user: string, // ID
    public readonly category: string, // ID
    public readonly img?: [{}],
  ) {}

  static create(object: { [key: string]: any }): [string?, CreateProductDto?] {
    const {
      name,
      description,
      img,
      price,
      stock,
      isAvailable,
      user,
      category,
    } = object;
    let availableBoolean = isAvailable;

    if (!name) return ["Name is required"];
    if (!description) return ["Description is required"];
    if (!price) return ["Price is required"];
    if (isNaN(price)) return ["Price must be a number"];
    if (price < 0) return ["Price must be zero or greater"];
    if (!stock) return ["Stock is required"];
    if (stock < 0) return ["Stock must be zero or greater"];
    if (isNaN(stock)) return ["Stock must be a number"];
    if (!user) return ["User is required"];
    if (!Validators.isMongoId(user)) return ["User must be a valid ID"];
    if (!category) return ["Category is required"];
    if (!Validators.isMongoId(category)) return ["Category must be a valid ID"];

    if (isAvailable === undefined) availableBoolean = true;
    if (typeof isAvailable !== "boolean") {
      if (isAvailable === "true" || isAvailable === "false")
        availableBoolean = isAvailable === "true";
      else return ["isAvailable must be boolean"];
    }

    return [
      ,
      new CreateProductDto(
        name,
        description,
        price,
        stock,
        availableBoolean,
        user,
        category,
        img,
      ),
    ];
  }
}
