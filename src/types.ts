export interface District {
  id: string;
  name: string;
  malayalamName: string;
  image: string;
  description: string;
  capital: string;
  area: string;
  population: string;
  highlights: string[];
}

export interface FamousPlace {
  id: string;
  name: string;
  image: string;
  category: "Hill Station" | "Backwaters" | "Beach" | "Heritage" | "Wildlife";
  description: string;
  location: string;
  bestTimeToVisit: string;
}

export interface CultureItem {
  id: string;
  name: string;
  image: string;
  description: string;
  origin: string;
  keyFeature: string;
}

export interface Festival {
  id: string;
  name: string;
  image: string;
  description: string;
  timing: string;
  keyRitual: string;
}

export interface FoodItem {
  id: string;
  name: string;
  image: string;
  description: string;
  type: "Vegetarian" | "Non-Vegetarian" | "Sweet";
  ingredients: string[];
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
  category: "Nature" | "Culture" | "Food" | "Life";
  aspectRatio?: string;
}

export interface FactItem {
  id: string;
  label: string;
  value: number;
  suffix: string;
  description: string;
}
