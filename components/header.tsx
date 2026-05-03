"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag } from "lucide-react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="font-serif text-2xl tracking-tight">
            Bella Napoli
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="#cardapio"
              className="text-sm tracking-wide hover:text-primary transition-colors"
            >
              Cardápio
            </Link>
            <Link
              href="#sobre"
              className="text-sm tracking-wide hover:text-primary transition-colors"
            >
              Sobre
            </Link>
            <Link
              href="#contato"
              className="text-sm tracking-wide hover:text-primary transition-colors"
            >
              Contato
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <button className="relative p-2 hover:bg-secondary rounded-full transition-colors">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                0
              </span>
            </button>

            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>

            <Link
              href="#cardapio"
              className="hidden md:inline-flex px-6 py-2.5 bg-accent text-accent-foreground text-sm rounded-full hover:bg-accent/90 transition-colors"
            >
              Fazer Pedido
            </Link>
          </div>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden pt-4 pb-2 flex flex-col gap-4">
            <Link
              href="#cardapio"
              className="text-sm tracking-wide hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Cardápio
            </Link>
            <Link
              href="#sobre"
              className="text-sm tracking-wide hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Sobre
            </Link>
            <Link
              href="#contato"
              className="text-sm tracking-wide hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Contato
            </Link>
            <Link
              href="#cardapio"
              className="px-6 py-2.5 bg-accent text-accent-foreground text-sm rounded-full hover:bg-accent/90 transition-colors text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              Fazer Pedido
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
