export interface Restaurant {
    id?: string;
    name: string;
    cuisine: Cuisine[];
    neighborhood?: string;
    address?: string;
    phone?: string;
    rating?: number;
    comments?: string[];
}

export type Cuisine = string;