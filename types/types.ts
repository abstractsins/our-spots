export interface Restaurant {
    // id is a string generated from other properties (optional when creating)
    id?: string;
    name: string;
    cuisine: string[];
    neighborhood?: string;
    address?: string;
    phone?: string;
    rating?: number;
    comments?: string[];
}

export interface QuickLink {
    label: string;
    onclick: () => void;
    title?: string;
}