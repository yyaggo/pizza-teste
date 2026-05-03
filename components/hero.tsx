import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      <div className="max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <p className="text-sm tracking-widest text-muted-foreground uppercase">
                Pizzaria Artesanal
              </p>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-tight text-balance">
                Sabores autênticos da Itália
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
                Cada pizza é uma obra de arte, feita com ingredientes
                selecionados e massa fermentada naturalmente por 72 horas.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#cardapio"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors group"
              >
                Ver Cardápio
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#sobre"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-border rounded-full hover:bg-secondary transition-colors"
              >
                Nossa História
              </Link>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <p className="font-serif text-3xl">15+</p>
                <p className="text-sm text-muted-foreground">Anos de tradição</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <p className="font-serif text-3xl">50+</p>
                <p className="text-sm text-muted-foreground">Sabores únicos</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <p className="font-serif text-3xl">4.9</p>
                <p className="text-sm text-muted-foreground">Avaliação</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-square rounded-3xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&h=800&fit=crop"
                alt="Pizza artesanal italiana com ingredientes frescos"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-2xl shadow-lg">
              <p className="text-sm text-muted-foreground">Delivery em até</p>
              <p className="font-serif text-2xl">45 min</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
