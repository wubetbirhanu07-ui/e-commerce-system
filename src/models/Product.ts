import { calculateDiscount } from '../utils/discountCalculator.js';
import { calculateTax } from '../utils/taxCalculator.js';

export class Product {
    constructor(
        public id: number,
        public title: string,
        public price: number,
        public discountPercentage: number,
        public category: string
    ) {}

    displayDetails(): void {
        console.log(`Product: ${this.title} | Category: ${this.category} | Price: $${this.price}`);
    }

    getPriceWithDiscount(): number {
        const discount = calculateDiscount(this.price, this.discountPercentage);
        const tax = calculateTax(this.price - discount, this.category);
        return parseFloat((this.price - discount + tax).toFixed(2));
    }
}