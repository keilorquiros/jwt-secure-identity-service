import { ProductModel } from "../../data";
import { CreateProductDto, CustomError, PaginationDto } from "../../domain";

export class ProductService {
  // DI
  constructor() {}

  async createProduct(createProductDto: CreateProductDto) {
    const productExists = await ProductModel.findOne({
      name: createProductDto.name,
    });
    if (productExists) throw CustomError.badRequest("Product already exists");

    try {
      const product = new ProductModel(createProductDto);
      console.log(product);
      await product.save();
      return product;
    } catch (error) {
      console.log(error);
      throw CustomError.internalServerError("Error creating product");
    }
  }

  async getAllProducts(paginationDto: PaginationDto) {
    const { page, limit } = paginationDto;
    const skip = (page - 1) * limit;

    try {
      const [total, products] = await Promise.all([
        ProductModel.countDocuments(),
        ProductModel.find()
          .skip(skip)
          .limit(limit)
          .populate("user", "name email")
          .populate("category", "name"),
      ]);
      if (!total) throw CustomError.notFound("Products not found");
      if (!products) throw CustomError.notFound("Products not found");

      return {
        page: page,
        limit: limit,
        total: total,
        next:
          limit * page <= total
            ? `/api/products?page=${page + 1}&limit=${limit}`
            : null,
        prev:
          page - 1 > 0 ? `/api/products?page=${page - 1}&limit=${limit}` : null,
        products: products,
      };
    } catch (error) {
      console.log(error);
      throw CustomError.internalServerError("Error getting products");
    }
  }
}
