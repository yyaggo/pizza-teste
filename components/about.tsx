import Image from "next/image";

const features = [
  {
    number: "01",
    title: "Ingredientes Premium",
    description:
      "Importamos diretamente da Itália os melhores ingredientes para garantir a autenticidade dos sabores.",
  },
  {
    number: "02",
    title: "Massa Artesanal",
    description:
      "Nossa massa é fermentada naturalmente por 72 horas, resultando em uma textura leve e saborosa.",
  },
  {
    number: "03",
    title: "Forno a Lenha",
    description:
      "Pizzas assadas em forno a lenha tradicional, atingindo a temperatura perfeita para cada receita.",
  },
];

export function About() {
  return (
    <section id="sobre" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1593504049359-74330189a345?w=400&h=500&fit=crop"
                    alt="Chef preparando pizza"
                    width={400}
                    height={500}
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-12">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1579751626657-72bc17010498?w=400&h=500&fit=crop"
                    alt="Forno a lenha tradicional"
                    width={400}
                    height={500}
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-sm tracking-widest text-muted-foreground uppercase">
                Nossa História
              </p>
              <h2 className="font-serif text-4xl md:text-5xl leading-tight">
                Uma tradição que atravessa gerações
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Fundada em 2009, a Bella Napoli nasceu do sonho de trazer os
                autênticos sabores de Nápoles para o Brasil. Nossa receita de
                família, passada de geração em geração, é o segredo por trás de
                cada pizza que servimos.
              </p>
            </div>

            <div className="space-y-6">
              {features.map((feature) => (
                <div key={feature.number} className="flex gap-6">
                  <span className="font-serif text-3xl text-primary">
                    {feature.number}
                  </span>
                  <div>
                    <h3 className="font-medium text-lg mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
