import { Product } from './models/Product.js';
import { fetchProducts } from './services/apiService.js';
import { handleError } from './utils/errorHandler.js';

async function init() {
    try {
        const rawData = await fetchProducts();

        
        const products: Product[] = rawData.map(item => new Product(
            item.id,
            item.title,
            item.price,
            item.discountPercentage,
            item.category
        ));

        console.log(" E-Commerce System Output");
        products.slice(0, 5).forEach(product => { 
            product.displayDetails();
            console.log(`Final Price (After Discount & Tax): $${product.getPriceWithDiscount()}`);
            console.log(" ");
        });

    } catch (error) {
        handleError(error);
    }
}

init();