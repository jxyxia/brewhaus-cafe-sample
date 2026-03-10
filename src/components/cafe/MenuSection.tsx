import { useState, useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

type Category = "All" | "Coffee" | "Cold Brews" | "Breakfast" | "Sandwiches" | "Desserts";

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  category: Category;
  image: string;
  isVeg: boolean;
  rotate?: string;
  featured?: boolean;
}

const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "Biscoff Velvet Latte",
    description: "A smooth latte with crushed biscoff inside & on top, finished with a dusting of warm spice.",
    price: "₹199",
    category: "Coffee",
    image: "/images/cappuccino.jpg",
    isVeg: true,
    rotate: "-rotate-1",
    featured: true,
  },
  {
    id: 2,
    name: "Waffle Pops",
    description: "Crispy waffle slices drizzled with chocolate sauce and whipped cream, with jam compote.",
    price: "₹209",
    category: "Desserts",
    image: "/images/waffles.jpg",
    isVeg: true,
    rotate: "rotate-1",
  },
  {
    id: 3,
    name: "Penne Veg Pasta",
    description: "Comfort penne pasta tossed in your choice of sauce — creamy, tangy, or best of both worlds.",
    price: "₹299",
    category: "Breakfast",
    image: "/images/pasta.jpg",
    isVeg: true,
  },
  {
    id: 4,
    name: "Lebanese Power Bowl",
    description: "A fresh, flavour-packed bowl with hummus, falafel tikki, garlic yogurt, pickled veggies and toasted bread.",
    price: "₹299",
    category: "Breakfast",
    image: "/images/lebanese.jpg",
    isVeg: true,
    rotate: "-rotate-1",
  },
  {
    id: 5,
    name: "Brew Special Meal",
    description: "A wholesome, satisfying plate curated the Brew Haus way! Paired with sides, brewed just right.",
    price: "₹349",
    category: "Breakfast",
    image: "/images/interior.jpg",
    isVeg: false,
    rotate: "rotate-1",
    featured: true,
  },
  {
    id: 6,
    name: "Biscoff Cheesecake",
    description: "Creamy cheesecake layered with Biscoff spread and biscuit crunch. Made to slow you down.",
    price: "₹209",
    category: "Desserts",
    image: "/images/tartlets.jpg",
    isVeg: true,
  },
  {
    id: 7,
    name: "Classic Sub Sandwich",
    description: "Grilled multigrain toast stuffed with paneer, veggies and chipotle sauce. Filling and bold.",
    price: "₹249",
    category: "Sandwiches",
    image: "/images/burger.jpg",
    isVeg: true,
    rotate: "-rotate-1",
  },
  {
    id: 8,
    name: "Bruschetta Mozzarella",
    description: "Four slices of crusty baguette topped with fresh tomato, basil and creamy mozzarella.",
    price: "₹249",
    category: "Sandwiches",
    image: "/images/bruschetta.jpg",
    isVeg: true,
  },
  {
    id: 9,
    name: "Loaded Nachos",
    description: "Tortilla chips loaded with salsa, jalapeños, coriander and a generous drizzle of sour cream.",
    price: "₹249",
    category: "Cold Brews",
    image: "/images/nachos.jpg",
    isVeg: true,
    rotate: "rotate-1",
  },
];

const categories: Category[] = ["All", "Coffee", "Cold Brews", "Breakfast", "Sandwiches", "Desserts"];

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useScrollAnimation(ref);

  const filtered = activeCategory === "All" ? menuItems : menuItems.filter((i) => i.category === activeCategory);

  return (
    <section id="menu" ref={ref} className="bg-[#F5EFE6] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p
            className="text-[#C4622D] uppercase tracking-widest mb-3"
            style={{ fontFamily: "'DM Mono', monospace", fontSize: "11px", letterSpacing: "0.2em" }}
          >
            Crafted with care
          </p>
          <h2
            className="font-cormorant font-bold text-[#2C1A0E] mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 5vw, 56px)", lineHeight: 1.1 }}
          >
            What We Brew & Serve
          </h2>
          {/* Terracotta underline flourish */}
          <div className="flex items-center justify-center gap-2">
            <div className="h-px w-12 bg-[#C4622D]/40" />
            <div className="h-1 w-16 rounded-full bg-[#C4622D]" />
            <div className="h-px w-12 bg-[#C4622D]/40" />
          </div>
        </div>

        {/* Category Tabs */}
        <div
          className={`flex flex-wrap justify-center gap-2 mb-12 transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`relative px-4 py-2 text-xs uppercase tracking-wider transition-all duration-300 rounded-sm ${
                activeCategory === cat
                  ? "text-[#C4622D]"
                  : "text-[#2C1A0E]/60 hover:text-[#2C1A0E]"
              }`}
              style={{ fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em" }}
            >
              {cat}
              {activeCategory === cat && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C4622D] rounded-full transition-all duration-300" />
              )}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filtered.map((item, idx) => (
            <div
              key={item.id}
              className={`group bg-[#EDE0CE] rounded-xl overflow-hidden border-2 border-dashed border-[#C4622D]/20 hover:border-[#C4622D]/50 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ${item.rotate || ""} ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                {item.featured && (
                  <span
                    className="absolute top-3 right-3 bg-[#C4622D] text-[#EDE0CE] px-2.5 py-1 rounded-sm text-xs uppercase tracking-wider"
                    style={{ fontFamily: "'DM Mono', monospace", fontSize: "9px", letterSpacing: "0.1em" }}
                  >
                    Featured
                  </span>
                )}
              </div>

              {/* Card body */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3
                    className="font-playfair font-semibold text-[#2C1A0E] leading-snug flex-1"
                    style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px" }}
                  >
                    {item.name}
                  </h3>
                  {/* Veg / Non-veg indicator */}
                  <div
                    className={`mt-1 w-4 h-4 flex-shrink-0 border rounded-sm flex items-center justify-center ${
                      item.isVeg ? "border-green-600" : "border-red-600"
                    }`}
                  >
                    <div className={`w-2 h-2 rounded-full ${item.isVeg ? "bg-green-600" : "bg-red-600"}`} />
                  </div>
                </div>
                <p
                  className="text-[#1E1208]/65 font-light mb-4 leading-relaxed line-clamp-2"
                  style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", lineHeight: 1.6 }}
                >
                  {item.description}
                </p>
                <span
                  className="text-[#C4622D] font-semibold"
                  style={{ fontFamily: "'DM Mono', monospace", fontSize: "16px" }}
                >
                  {item.price}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Price note */}
        <p
          className={`text-center mt-10 text-[#2C1A0E]/50 transition-all duration-700 delay-300 ${isVisible ? "opacity-100" : "opacity-0"}`}
          style={{ fontFamily: "'DM Mono', monospace", fontSize: "11px", letterSpacing: "0.08em" }}
        >
          ₹200–400 per person · GST & service charge applicable
        </p>
      </div>
    </section>
  );
}
