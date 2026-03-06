export interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    stock: number;
    status: 'Available' | 'Out of Stock' | 'Limited' | 'Discontinued';
    description: string;
    sku?: string;           
    rating?: number;         
    manufacturer?: string;   
}