export const CATEGORIES = [
    "Web",
    "UI/UX",
    "API",
    "Design",
    "Logiciel",
    "Jeu",
] as const;
export type Category = (typeof CATEGORIES)[number];
