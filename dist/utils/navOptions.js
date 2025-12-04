const quickAddRestaurant = {
    label: "Quick Add",
    onclick: () => { console.log("Quick Add Restaurant clicked"); },
    title: "Quickly add a new restaurant to your list"
};
const pickRandomRestaurant = {
    label: "I'm Feeling Hungry",
    onclick: () => { console.log("Pick Random Restaurant clicked"); },
    title: "Get a random restaurant suggestion"
};
const logExperience = {
    label: "Log Experience",
    onclick: () => { console.log("Log Experience clicked"); },
    title: "Log your dining experience at a restaurant"
};
export const quickLinks = [
    quickAddRestaurant,
    pickRandomRestaurant,
    logExperience
];
