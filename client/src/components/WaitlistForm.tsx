import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Sparkles } from "lucide-react";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      toast({
        title: "Email inválido",
        description: "Por favor, insira um email válido.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    console.log('Waitlist submission:', email);
    
    // TODO: Remove mock functionality - integrate with real API
    setTimeout(() => {
      toast({
        title: "Bem-vindo à lista!",
        description: "Você será notificado quando lançarmos. Prepare-se para sua transformação heroica!",
      });
      setEmail("");
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section id="waitlist" className="py-24 px-6 bg-gradient-to-br from-primary/5 via-chart-2/5 to-chart-3/5">
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-primary">Lançamento em Breve</span>
        </div>
        
        <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6 text-foreground">
          Pronto para Sua
          <br />
          Transformação Heroica?
        </h2>
        
        <p className="text-xl text-muted-foreground mb-10">
          Entre para a lista de espera e seja um dos primeiros a experimentar. 
          Receba uma transformação gratuita no lançamento!
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="seu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 h-12 text-base"
            disabled={isSubmitting}
            data-testid="input-email"
          />
          <Button 
            type="submit" 
            size="lg"
            className="bg-chart-3 text-primary-foreground hover:bg-chart-3 border border-chart-3 h-12 px-8 font-semibold"
            disabled={isSubmitting}
            data-testid="button-submit"
          >
            {isSubmitting ? "Enviando..." : "Entrar na Lista"}
          </Button>
        </form>

        <p className="text-sm text-muted-foreground mt-6">
          Ao se inscrever, você concorda em receber atualizações sobre o lançamento.
        </p>
      </div>
    </section>
  );
}
