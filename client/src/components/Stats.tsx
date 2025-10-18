import { Users, Zap, Star, Trophy } from "lucide-react";

export default function Stats() {
  const stats = [
    { id: 1, label: "Fotos Transformadas", value: "50,000+", icon: Zap },
    { id: 2, label: "Heróis Satisfeitos", value: "12,000+", icon: Users },
    { id: 3, label: "Avaliação Média", value: "4.9/5", icon: Star },
    { id: 4, label: "Super-Heróis Disponíveis", value: "50+", icon: Trophy },
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.id} className="text-center" data-testid={`stat-${stat.id}`}>
                <div className="flex justify-center mb-3">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <div className="font-heading font-bold text-4xl text-foreground mb-2">
                  {stat.value}
                </div>
                <p className="text-muted-foreground text-sm">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
