import { Card, CardContent } from "@/components/ui/card";
import { Zap, Image, Lock, Heart } from "lucide-react";

export default function Features() {
  const features = [
    {
      id: 1,
      title: "IA de Última Geração",
      description: "Powered by Nano Banana AI, a tecnologia mais avançada em transformação de imagens com resultados fotorealistas.",
      icon: Zap,
    },
    {
      id: 2,
      title: "Alta Qualidade",
      description: "Receba imagens em resolução máxima, perfeitas para compartilhar nas redes sociais ou imprimir.",
      icon: Image,
    },
    {
      id: 3,
      title: "100% Seguro",
      description: "Suas fotos são processadas com segurança e privacidade total. Nós não armazenamos suas imagens.",
      icon: Lock,
    },
    {
      id: 4,
      title: "Resultados em Minutos",
      description: "Não espere horas! Nossa IA processa sua transformação em apenas alguns minutos.",
      icon: Heart,
    },
  ];

  return (
    <section className="py-24 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4 text-foreground">
            Por Que Nos Escolher
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A melhor tecnologia para as melhores transformações
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.id} className="hover-elevate transition-all duration-300" data-testid={`card-feature-${feature.id}`}>
                <CardContent className="p-8 text-center">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-xl mb-3 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
