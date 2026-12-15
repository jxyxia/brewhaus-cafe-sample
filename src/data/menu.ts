/**
 * The café's menu as it appears on its current site: names, descriptions and prices unchanged.
 * Photos are only attached where the guest photo shows that dish.
 */
export type MenuCategory = "Coffee" | "Plates" | "Snacks & sandwiches" | "Desserts";

export interface MenuItem {
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  photo?: string;
  /** Drawing used when there is no matching photo. */
  art?: "cheesecake" | "sub" | "meal";
  /** Card colour from the mural palette. */
  tint: "mural" | "pendant" | "sky" | "bloom" | "leaf" | "brick";
  featured?: boolean;
}

export const MENU_CATEGORIES: ("All" | MenuCategory)[] = ["All", "Coffee", "Plates", "Snacks & sandwiches", "Desserts"];

export const MENU: MenuItem[] = [
  {
    name: "Biscoff Velvet Latte",
    description: "A smooth latte with crushed biscoff inside & on top, finished with a dusting of warm spice.",
    price: 199,
    category: "Coffee",
    photo: "/images/cappuccino.jpg",
    tint: "mural",
    featured: true,
  },
  {
    name: "Waffle Pops",
    description: "Crispy waffle slices drizzled with chocolate sauce and whipped cream, with jam compote.",
    price: 209,
    category: "Desserts",
    photo: "/images/waffles.jpg",
    tint: "bloom",
  },
  {
    name: "Penne Veg Pasta",
    description: "Comfort penne pasta tossed in your choice of sauce: creamy, tangy, or best of both worlds.",
    price: 299,
    category: "Plates",
    photo: "/images/pasta.jpg",
    tint: "brick",
  },
  {
    name: "Lebanese Power Bowl",
    description: "A fresh, flavour-packed bowl with hummus, falafel tikki, garlic yogurt, pickled veggies and toasted bread.",
    price: 299,
    category: "Plates",
    photo: "/images/lebanese.jpg",
    tint: "leaf",
  },
  {
    name: "Brew Special Meal",
    description: "A wholesome, satisfying plate curated the Brew Haus way, paired with sides.",
    price: 349,
    category: "Plates",
    art: "meal",
    tint: "pendant",
  },
  {
    name: "Biscoff Cheesecake",
    description: "Creamy cheesecake layered with Biscoff spread and biscuit crunch. Made to slow you down.",
    price: 209,
    category: "Desserts",
    art: "cheesecake",
    tint: "mural",
  },
  {
    name: "Classic Sub Sandwich",
    description: "Grilled multigrain toast stuffed with paneer, veggies and chipotle sauce. Filling and bold.",
    price: 249,
    category: "Snacks & sandwiches",
    art: "sub",
    tint: "sky",
  },
  {
    name: "Bruschetta Mozzarella",
    description: "Four slices of crusty baguette topped with fresh tomato, basil and creamy mozzarella.",
    price: 249,
    category: "Snacks & sandwiches",
    photo: "/images/bruschetta.jpg",
    tint: "brick",
  },
  {
    name: "Loaded Nachos",
    description: "Tortilla chips loaded with salsa, jalapeños, coriander and a generous drizzle of sour cream.",
    price: 249,
    category: "Snacks & sandwiches",
    photo: "/images/nachos.jpg",
    tint: "pendant",
  },
];
