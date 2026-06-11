export class CreateCategoryDto {
  private constructor(
    public readonly name: string,
    public readonly description: string,
    public readonly isAvailable?: boolean,
    public readonly img?: string,
  ) {}

  static create(object: { [key: string]: any }): [string?, CreateCategoryDto?] {
    const { name, description, isAvailable, img } = object;
    let availableBoolean = isAvailable;

    if (!name) return ["Misshing name"];
    if (!description) return ["Misshing description"];
    if (isAvailable === undefined)
      return [, new CreateCategoryDto(name, description, img)];

    if (typeof isAvailable !== "boolean") {
      if (isAvailable === "true" || isAvailable === "false")
        availableBoolean = isAvailable === "true";
      else return ["isAvailable must be boolean"];
    }

    return [, new CreateCategoryDto(name, description, availableBoolean, img)];
  }
}
