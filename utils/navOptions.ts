import { QuickLink } from "@/types/typesUI";

const quickAddRestaurant: QuickLink = {
    label: "Quick Add",
    onclick: () => { console.log("Quick Add Restaurant clicked"); },
    title: "Quickly add a new restaurant to your list"
};

const pickRandomRestaurant: QuickLink = {
    label: "I'm Feeling Hungry",
    onclick: () => { console.log("Pick Random Restaurant clicked"); },
    title: "Get a random restaurant suggestion"
}

const logExperience: QuickLink = {
    label: "Log Experience",
    onclick: () => { console.log("Log Experience clicked"); },
    title: "Log your dining experience at a restaurant"
}

export const quickLinks: QuickLink[] = [
    quickAddRestaurant,
    pickRandomRestaurant,
    logExperience
];