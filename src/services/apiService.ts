import { APIError } from '../utils/errorHandler.js';

export const fetchProducts = async (): Promise<any[]> => {
    try {
        const response = await fetch('https://dummyjson.com');
        
        if (!response.ok) {
            throw new APIError("Failed to retrieve product data", response.status);
        }

        const data = await response.json();
        return data.products;
    } catch (error) {
        if (error instanceof APIError) throw error;
        throw new APIError("Network connectivity issue");
    }
};