"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";

const categories = [
  { id: "todas", label: "Todas" },
  { id: "tradicionais", label: "Tradicionais" },
  { id: "especiais", label: "Especiais" },
  { id: "doces", label: "Doces" },
];

const pizzas = [
  {
    id: 1,
    name: "Margherita",
    description: "Molho de tomate, mozzarella di bufala, manjericão fresco",
    price: 52.9,
    category: "tradicionais",
    image:
      "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Pepperoni",
    description: "Molho de tomate, mozzarella, pepperoni artesanal",
    price: 58.9,
    category: "tradicionais",
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Quattro Formaggi",
    description: "Mozzarella, gorgonzola, parmesão, provolone",
    price: 62.9,
    category: "especiais",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    name: "Prosciutto e Rúcula",
    description: "Mozzarella, presunto de Parma, rúcula, parmesão",
    price: 68.9,
    category: "especiais",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=400&fit=crop",
  },
  {
    id: 5,
    name: "Vegetariana",
    description: "Abobrinha, berinjela, pimentões, tomate cereja, azeitonas",
    price: 56.9,
    category: "especiais",
    image:
      "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400&h=400&fit=crop",
  },
  {
    id: 6,
    name: "Nutella com Morango",
    description: "Nutella, morangos frescos, açúcar de confeiteiro",
    price: 48.9,
    category: "doces",
    image:
      "https://images.unsplash.com/photo-1481391032119-d89fee407e44?w=400&h=400&fit=crop",
  },
];

export function Menu() {
  const [activeCategory, setActiveCategory] = useState("todas");

  const filteredPizzas =
    activeCategory === "todas"
      ? pizzas
      : pizzas.filter((pizza) => pizza.category === activeCategory);

  return (
    <section id="cardapio" className="py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center space-y-4 mb-12">
          <p className="text-sm tracking-widest text-muted-foreground uppercase">
            Nosso Cardápio
          </p>
          <h2 className="font-serif text-4xl md:text-5xl">
            Escolha sua favorita
          </h2>
        </div>

        <div className="flex justify-center gap-2 mb-12 flex-wrap">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2.5 rounded-full text-sm transition-colors ${
                activeCategory === category.id
                  ? "bg-accent text-accent-foreground"
                  : "bg-card hover:bg-muted"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPizzas.map((pizza) => (
            <div
              key={pizza.id}
              className="bg-card rounded-2xl overflow-hidden group hover:shadow-lg transition-shadow"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={pizza.image}
                  alt={pizza.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-xl mb-2">{pizza.name}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {pizza.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t">
                  <p className="font-serif text-xl">
                    R$ {pizza.price.toFixed(2).replace(".", ",")}
                  </p>
                  <button className="p-3 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors">
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
