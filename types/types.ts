export interface Restaurant {
    id?: string;
    name: string;
    cuisine: Cuisine[];
    neighborhood?: string;
    address?: string;
    phone?: string;
    rating?: number;
    comments?: RestaurantComment[];
}

export interface RestaurantComment {
    id?: string;
    restaurantId: string;
    comment: string;
    createdAt?: Date;
}


export type Cuisine = {
    name: string;
    displayName: string;
};

export type Neighborhood = {
    name: string;
    displayName: string;
};


export interface FoodItem {
    id?: string;
    name: string;
    description?: string;
    restaurantId: string;
    comments?: FoodItemComment[];
    photoId?: string;
}

export interface FoodItemComment {
    id?: string;
    foodItemId: string;
    comment: string;
    createdAt?: Date;
}