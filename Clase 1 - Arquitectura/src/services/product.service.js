import ProductsRepository from "../repositories/products.repositories.js";
import { PRODUCT_STATUS } from "../utils/constanst.js";

class ProductService {
    constructor() {
        this.repository = new ProductsRepository()
    }

    findAll = async () => {
        return await this.repository.findAll();
    }

    findById = async (id) => {
        return await this.repository.findById(id);
    }

    create = async (product) => {
        return await this.repository.create({
            name: product.name,
            price: product.price,
            stock: product.stock,
            status: product.stock > 0 ? PRODUCT_STATUS.AVAILABLE : PRODUCT_STATUS.OUT_OF_STOCK,
            active: product.active ?? true
        });
    }

    update = async (id, product) => {
        return await this.repository.update(id, product);
    }

    delete = async (id) => {
        return await this.repository.delete(id);
    }
}

export default ProductService
