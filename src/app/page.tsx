// app/apple/page.tsx
"use client";

import React from "react";

export const SITE_CONFIG = {
  siteKey: "apple",
  title: "Apple — Hassan",
  nav: ["Mac", "iPad", "iPhone", "Watch", "AirPods", "TV & Home", "Support"],
  heroTitle: "iPhone 15 Pro",
  heroSubtitle: "Titanium. So strong. So light. So Pro. Designed by Hassan.",
  heroImage:
    "https://images.unsplash.com/photo-1603899123097-0f18b6b46f1a?auto=format&fit=crop&w=1600&q=80"
};

const Header: React.FC<{ config: typeof SITE_CONFIG }> = ({ config }) => (
  <header className="sticky top-0 z-50 bg-white border-b">
    <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
      <div className="font-bold text-xl"></div>
      <nav className="hidden md:flex gap-6 text-sm">
        {config.nav.map((n) => (
          <a key={n} href="#" className="hover:underline">
            {n}
          </a>
        ))}
      </nav>
      <div className="hidden md:flex gap-3">
        <button className="text-sm">Search</button>
        <button className="text-sm">Bag</button>
      </div>
      <div className="md:hidden">
        <button className="px-3 py-2 border rounded-md">Menu</button>
      </div>
    </div>
  </header>
);

const Hero: React.FC<{ config: typeof SITE_CONFIG }> = ({ config }) => (
  <section className="bg-black text-white text-center">
    <div className="max-w-5xl mx-auto px-6 py-20">
      <h1 className="text-5xl md:text-6xl font-bold">{config.heroTitle}</h1>
      <p className="mt-4 text-lg">{config.heroSubtitle}</p>
      <div className="mt-6 flex gap-6 justify-center">
        <button className="px-6 py-3 bg-white text-black rounded-md font-medium">
          Learn more
        </button>
        <button className="px-6 py-3 bg-blue-600 rounded-md font-medium">
          Buy
        </button>
      </div>
      <div className="mt-10">
        <img
          src={config.heroImage}
          alt="Apple Hero"
          className="mx-auto rounded-xl shadow-lg"
        />
      </div>
    </div>
  </section>
);

const ProductCard: React.FC<{ title: string; subtitle: string; img: string }> = ({
  title,
  subtitle,
  img
}) => (
  <div className="bg-white text-center rounded-xl overflow-hidden shadow">
    <img src={img} alt={title} className="w-full h-80 object-cover" />
    <div className="p-6">
      <h3 className="text-2xl font-bold">{title}</h3>
      <p className="mt-2 text-gray-600">{subtitle}</p>
      <div className="mt-4 flex gap-4 justify-center">
        <button className="text-blue-600 font-medium">Learn more</button>
        <button className="text-blue-600 font-medium">Buy</button>
      </div>
    </div>
  </div>
);

const Products: React.FC = () => {
  const products = [
    {
      title: "MacBook Pro",
      subtitle: "Supercharged by M3 chip. Built by Hassan.",
      img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80"
    },
    {
      title: "Apple Watch",
      subtitle: "A healthy leap ahead.",
      img: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80"
    },
    {
      title: "AirPods Pro",
      subtitle: "Rebuilt from the sound up.",
      img: "https://images.unsplash.com/photo-1585386959984-a41552231693?auto=format&fit=crop&w=1200&q=80"
    }
  ];
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-8">
      {products.map((p, i) => (
        <ProductCard key={i} {...p} />
      ))}
    </section>
  );
};

const Footer: React.FC = () => (
  <footer className="bg-gray-100 border-t">
    <div className="max-w-7xl mx-auto px-6 py-10 text-sm text-gray-600 flex flex-col md:flex-row justify-between">
      <div>© {new Date().getFullYear()} Hassan — Apple Style Demo</div>
      <div className="flex gap-4">
        <a href="#">Privacy</a>
        <a href="#">Terms</a>
        <a href="#">Sitemap</a>
      </div>
    </div>
  </footer>
);

export default function Page() {
  const config = SITE_CONFIG;
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header config={config} />
      <Hero config={config} />
      <Products />
      <Footer />
    </div>
  );
}
