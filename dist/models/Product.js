import { calculateDiscount } from '../utils/discountCalculator.js';
import { calculateTax } from '../utils/taxCalculator.js';
export class Product {
    id;
    title;
    price;
    discountPercentage;
    category;
    constructor(id, title, price, discountPercentage, category) {
        this.id = id;
        this.title = title;
        this.price = price;
        this.discountPercentage = discountPercentage;
        this.category = category;
    }
    displayDetails() {
        console.log(`Product: ${this.title} | Category: ${this.category} | Price: $${this.price}`);
    }
    getPriceWithDiscount() {
        const discount = calculateDiscount(this.price, this.discountPercentage);
        const tax = calculateTax(this.price - discount, this.category);
        return parseFloat((this.price - discount + tax).toFixed(2));
    }
}
