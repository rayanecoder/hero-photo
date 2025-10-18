import { Card, CardContent } from "@/components/ui/card";
import { Zap, Shield, Flame, Star, Sparkles, Crown, Sword, Rocket } from "lucide-react";

export default function SuperheroGrid() {
  const superheroes = [
    { id: 1, name: "Batman", icon: Shield, color: "bg-gray-800" },
    { id: 2, name: "Superman", icon: Star, color: "bg-blue-600" },
    { id: 3, name: "Mulher Maravilha", icon: Crown, color: "bg-red-600" },
    { id: 4, name: "Homem de Ferro", icon: Rocket, color: "bg-yellow-600" },
    { id: 5, name: "Homem-Aranha", icon: Zap, color: "bg-red-500" },
    { id: 6, name: "Capitão América", icon: Shield, color: "bg-blue-500" },
    { id: 7, name: "Thor", icon: Zap, color: "bg-indigo-600" },
    { id: 8, name: "Flash", icon: Zap, color: "bg-red-600" },
    { id: 9, name: "Aquaman", icon: Sparkles, color: "bg-teal-600" },
    { id: 10, name: "Lanterna Verde", icon: Star, color: "bg-green-600" },
    { id: 11, name: "Viúva Negra", icon: Sword, color: "bg-gray-900" },
    { id: 12, name: "E muito mais...", icon: Flame, color: "bg-gradient-to-br from-primary to-chart-2" },
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4 text-foreground">
            Escolha Seu Herói
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Dezenas de super-heróis icônicos disponíveis para sua transformação
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {superheroes.map((hero) => {
            const Icon = hero.icon;
            
            return (
              <Card 
                key={hero.id} 
                className={`${hero.color} text-white hover-elevate active-elevate-2 cursor-pointer transition-all duration-300`}
                onClick={() => console.log(`Selected ${hero.name}`)}
                data-testid={`card-hero-${hero.id}`}
              >
                <CardContent className="p-6 flex flex-col items-center justify-center gap-3 min-h-[140px]">
                  <Icon className="w-10 h-10" />
                  <p className="font-heading font-semibold text-sm text-center">{hero.name}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
