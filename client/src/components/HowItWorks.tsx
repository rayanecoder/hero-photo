import { Card, CardContent } from "@/components/ui/card";
import { Upload, Sparkles, Download } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: "Envie Sua Foto",
      description: "Faça upload de uma foto clara do seu rosto. Quanto melhor a qualidade, melhor o resultado!",
      icon: Upload,
    },
    {
      number: 2,
      title: "Escolha Seu Herói",
      description: "Selecione entre dezenas de super-heróis icônicos. Batman, Superman, Mulher Maravilha e muito mais!",
      icon: Sparkles,
    },
    {
      number: 3,
      title: "Baixe Seu Resultado",
      description: "Em minutos, receba sua transformação épica em alta qualidade, pronta para compartilhar!",
      icon: Download,
    },
  ];

  return (
    <section id="how-it-works" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4 text-foreground">
            Como Funciona
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Três passos simples para sua transformação heroica
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative">
                <Card className="h-full hover-elevate transition-all duration-300" data-testid={`card-step-${step.number}`}>
                  <CardContent className="p-8">
                    <div className="flex flex-col items-center text-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                      <div className="text-6xl font-heading font-bold text-primary/20">
                        {step.number}
                      </div>
                      <h3 className="font-heading font-semibold text-2xl text-foreground">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
                
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <div className="w-8 h-0.5 bg-primary/30" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
