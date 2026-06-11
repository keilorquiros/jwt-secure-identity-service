import { CategoryModel } from "../../data";
import {
  CreateCategoryDto,
  CustomError,
  PaginationDto,
  UserEntity,
} from "../../domain";

export class CategoryService {
  // DI
  constructor() {}

  async createCategory(createCategoryDto: CreateCategoryDto, user: UserEntity) {
    const categoryExists = await CategoryModel.findOne({
      name: createCategoryDto.name,
    });
    if (categoryExists) throw CustomError.badRequest("Category already exists");

    try {
      const category = new CategoryModel({
        ...createCategoryDto,
        user: user.id,
      });

      await category.save();
      return {
        id: category.id,
        name: category.name,
        description: category.description,
        isAvailable: category.isAvailable,
      };
    } catch (error) {
      throw CustomError.internalServerError("Error creating category");
    }
  }

  async getAllCategories(paginationDto: PaginationDto) {
    const { page, limit } = paginationDto;
    const skip = (page - 1) * limit;

    try {
      const [total, categories] = await Promise.all([
        CategoryModel.countDocuments(),
        CategoryModel.find().skip(skip).limit(limit),
      ]);
      if (!total) throw CustomError.notFound("Categories not found");
      if (!categories) throw CustomError.notFound("Categories not found");

      return {
        page: page,
        limit: limit,
        total: total,
        next:
          limit * page <= total
            ? `/api/categories?page=${page + 1}&limit=${limit}`
            : null,
        prev:
          page - 1 > 0
            ? `/api/categories?page=${page - 1}&limit=${limit}`
            : null,
        categories: categories.map((category) => ({
          id: category.id,
          name: category.name,
          description: category.description,
          isAvailable: category.isAvailable,
        })),
      };
    } catch (error) {
      console.log(error);
      throw CustomError.internalServerError("Error getting categories");
    }
  }
}
