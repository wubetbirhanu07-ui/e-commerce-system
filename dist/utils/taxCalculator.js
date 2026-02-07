export const calculateTax = (price, category) => {
    const taxRate = category.toLowerCase() === 'groceries' ? 0.03 : 0.0475;
    return price * taxRate;
};
