import Products from '../models/Product.js';

class ProductsRepository {
    findAll = async () => {
        return await Products.find({ active: { $ne: false } });
    }

    findById = async (id) => {
        return await Products.findById(id);
    }

    create = async (product) => {
        return await Products.create(product);
    }

    update = async (id, product) => {
        return await Products.findByIdAndUpdate(id, product, { new: true });
    }

    delete = async (id) => {
        return await Products.findByIdAndUpdate(id, { active: false }, { new: true });
    }
}

export default ProductsRepository
