/** Photos in public/images. Captions describe only what each photo shows. */
export interface Photo {
  src: string;
  caption: string;
  alt: string;
}

export const GALLERY: Photo[] = [
  { src: "/images/interior.jpg", caption: "the mural wall", alt: "Inside Brew Haus: the yellow mural wall, orange pendants, an espresso and fries" },
  { src: "/images/cappuccino.jpg", caption: "biscoff velvet latte", alt: "A Biscoff Velvet Latte with a crumb rim" },
  { src: "/images/waffles.jpg", caption: "waffle pops", alt: "Waffle Pops with whipped cream and jam compote" },
  { src: "/images/lebanese.jpg", caption: "lebanese power bowl", alt: "Lebanese Power Bowl with falafel, hummus and toasted bread" },
  { src: "/images/bruschetta.jpg", caption: "bruschetta mozzarella", alt: "Bruschetta topped with tomato, basil and mozzarella" },
  { src: "/images/pasta.jpg", caption: "penne veg pasta", alt: "A bowl of penne pasta in a creamy sauce" },
  { src: "/images/nachos.jpg", caption: "loaded nachos", alt: "Loaded nachos with salsa and sour cream" },
  { src: "/images/burger.jpg", caption: "fresh off the pass", alt: "A burger on a white plate" },
  { src: "/images/tartlets.jpg", caption: "spinach tartlets", alt: "Four spinach and cheese tartlets with salad in a skillet" },
];
