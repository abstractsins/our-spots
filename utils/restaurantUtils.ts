import { Restaurant } from "@/types/types";

export function createIdFromRestaurant(restaurant: Omit<Restaurant, 'id'>): string {
    const noSpaces = restaurant.name.replace(/\s+/g, '');
    const name = noSpaces.length >= 5 ? noSpaces.slice(0, 5) : noSpaces;
    const hood = restaurant.neighborhood ? restaurant.neighborhood.length >= 5 ? restaurant.neighborhood.slice(0, 5) : restaurant.neighborhood : '';
    const cuisine = restaurant.cuisine[0].length >= 3 ? restaurant.cuisine[0].slice(0, 3) : restaurant.cuisine[0];
    const randomNum = Math.floor(10000 + Math.random() * 90000);

    return `${name}${hood}${cuisine}${randomNum}`.toUpperCase();
}
