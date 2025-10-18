import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Sparkles } from "lucide-react";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const addToWaitlistMutation = useMutation({
    mutationFn: async (email: string) => {
      return apiRequest("/api/waitlist", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
    },
    onSuccess: () => {
      toast({
        title: "Bem-vindo à lista!",
        description: "Você será notificado quando lançarmos. Prepare-se para sua transformação heroica!",
      });
      setEmail("");
    },
    onError: (error: Error) => {
      const errorMessage = error.message.includes("already registered") 
        ? "Este email já está cadastrado na lista de espera."
        : "Ocorreu um erro. Tente novamente.";
      
      toast({
        title: "Erro",
        description: errorMessage,
        variant: "destructive",
      });
    },
  });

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

    addToWaitlistMutation.mutate(email);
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
            disabled={addToWaitlistMutation.isPending}
            data-testid="input-email"
          />
          <Button 
            type="submit" 
            size="lg"
            className="bg-chart-3 text-primary-foreground hover:bg-chart-3 border border-chart-3 h-12 px-8 font-semibold"
            disabled={addToWaitlistMutation.isPending}
            data-testid="button-submit"
          >
            {addToWaitlistMutation.isPending ? "Enviando..." : "Entrar na Lista"}
          </Button>
        </form>

        <p className="text-sm text-muted-foreground mt-6">
          Ao se inscrever, você concorda em receber atualizações sobre o lançamento.
        </p>
      </div>
    </section>
  );
}
