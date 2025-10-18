import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import heroImage from "@assets/generated_images/Hero_transformation_split_screen_aeef66ff.png";

export default function HeroSection() {
  const handleGetStarted = () => {
    console.log('Get started clicked');
    document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLearnMore = () => {
    console.log('Learn more clicked');
    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/85 to-background/95" />
      </div>
      
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-primary">Powered by Nano Banana AI</span>
        </div>
        
        <h1 className="font-heading font-bold text-5xl md:text-7xl tracking-tight mb-6 text-foreground">
          Transforme-se em Seu
          <br />
          <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
            Super-Herói Favorito
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12">
          Envie sua foto, escolha seu herói e receba uma transformação épica em minutos. 
          Tecnologia de IA de última geração para resultados incríveis.
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button 
            size="lg" 
            className="bg-chart-3 text-primary-foreground hover:bg-chart-3 border border-chart-3 px-8 py-6 text-lg font-semibold"
            onClick={handleGetStarted}
            data-testid="button-hero-cta"
          >
            Começar Agora - Grátis
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="px-8 py-6 text-lg backdrop-blur-sm"
            onClick={handleLearnMore}
            data-testid="button-hero-learn"
          >
            Saiba Mais
          </Button>
        </div>
      </div>
    </section>
  );
}
