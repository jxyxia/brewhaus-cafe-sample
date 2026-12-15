/**
 * Facts about the real café. Only change these with details the owners have confirmed.
 * Sources: the café's existing site copy and its public Google / EazyDiner listings.
 */
export const SITE = {
  name: "Brew Haus Café",
  nameDevanagari: "ब्रू हाउस कैफे",
  area: "Dadar West, Mumbai",
  address: [
    "Shop no. 2, Bhavani Shankar Cross Rd",
    "Opp. JaiGopal Industries, near Kabutar Khana",
    "Dadar West, Mumbai 400028",
  ],
  phoneDisplay: "022 3599 5662",
  phoneHref: "tel:02235995662",
  opensAt: "11am",
  /**
   * Opening hours, 24h clock, Mumbai time. "Opens 11am daily" is on the café's own site;
   * the 10pm close comes from its EazyDiner listing. Confirm both with the owners.
   */
  hours: { open: 11, close: 22, label: "11am – 10pm", days: "Every day" },
  rating: 4.5,
  mapsUrl: "https://maps.google.com/maps?q=Brew+Haus+Cafe+Dadar+West+Mumbai",
  reviewUrl: "https://search.google.com/local/writereview?placeid=ChIJL0vJVd--5zsRFGQpZzP7SGA",
  priceForOne: "₹200–400 per person",
} as const;

export const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Menu", href: "#menu" },
  { name: "Gallery", href: "#gallery" },
  { name: "Visit", href: "#visit" },
] as const;

/** Items for the scrolling ticker; names and prices from the current menu. */
export const TICKER = [
  "Biscoff Velvet Latte",
  "Waffle Pops",
  "Lebanese Power Bowl",
  "Penne Veg Pasta",
  "Brew Special Meal",
  "Biscoff Cheesecake",
  "Bruschetta Mozzarella",
  "Loaded Nachos",
  "Classic Sub Sandwich",
];
