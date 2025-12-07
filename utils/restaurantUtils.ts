import { Restaurant } from "@/types/types";

export function createIdFromRestaurant(
    restaurant: Omit<Restaurant, "id">
): string {
    const exclusionList = [
        "the", "and", "of", "by", "in", "on", "at",
        "for", "with", "a", "an", "to", "@", "&"
    ];

    // --- NAME PREFIX --------------------------------------------------------
    const nameParts = restaurant.name
        .split(/\s+/)
        .map(p => p.trim())
        .filter(Boolean);

    let namePrefix = "";

    if (nameParts.length > 1) {
        namePrefix = nameParts
            .filter(part => !exclusionList.includes(part.toLowerCase()))
            .map(part => part.slice(0, 3))
            .join("");
    } else {
        const single = restaurant.name.trim();
        namePrefix = single.slice(0, 9);
    }

    namePrefix = namePrefix.slice(0, 9);

    // --- HOOD PREFIX --------------------------------------------------------
    const hoodPrefix = restaurant.neighborhood
        ? restaurant.neighborhood.slice(0, 5)
        : "";

    // --- CUISINE PREFIX -----------------------------------------------------
    console.log(restaurant);
    const cuisinePrefix = restaurant.cuisine[0].slice(0, 3);

    // --- RANDOM NUMBERS -----------------------------------------------------
    const rand3 = Math.floor(Math.random() * 1000)
        .toString()
        .padStart(3, "0");

    const rand5 = Math.floor(10000 + Math.random() * 90000);

    // --- FINAL ID -----------------------------------------------------------
    return `${namePrefix}${rand3}${hoodPrefix}${cuisinePrefix}${rand5}`.toUpperCase();
}
