import { Sparkles } from "lucide-react";
import { SiInstagram, SiX, SiFacebook } from "react-icons/si";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted/20 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-heading font-bold text-xl text-foreground">HeroTransform</span>
            </div>
            <p className="text-muted-foreground mb-4 max-w-md">
              Transforme-se em seu super-herói favorito com a tecnologia de IA mais avançada. 
              Powered by Nano Banana AI.
            </p>
            <div className="flex items-center gap-4">
              <a 
                href="#" 
                className="w-9 h-9 rounded-md bg-muted flex items-center justify-center hover-elevate active-elevate-2 transition-all"
                onClick={(e) => { e.preventDefault(); console.log('Instagram clicked'); }}
                data-testid="link-instagram"
              >
                <SiInstagram className="w-4 h-4 text-foreground" />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-md bg-muted flex items-center justify-center hover-elevate active-elevate-2 transition-all"
                onClick={(e) => { e.preventDefault(); console.log('X/Twitter clicked'); }}
                data-testid="link-twitter"
              >
                <SiX className="w-4 h-4 text-foreground" />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-md bg-muted flex items-center justify-center hover-elevate active-elevate-2 transition-all"
                onClick={(e) => { e.preventDefault(); console.log('Facebook clicked'); }}
                data-testid="link-facebook"
              >
                <SiFacebook className="w-4 h-4 text-foreground" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-foreground mb-4">Sobre</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" onClick={(e) => { e.preventDefault(); console.log('Como funciona clicked'); }}>
                  Como Funciona
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" onClick={(e) => { e.preventDefault(); console.log('Preços clicked'); }}>
                  Preços
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" onClick={(e) => { e.preventDefault(); console.log('Blog clicked'); }}>
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-foreground mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" onClick={(e) => { e.preventDefault(); console.log('Privacidade clicked'); }}>
                  Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" onClick={(e) => { e.preventDefault(); console.log('Termos clicked'); }}>
                  Termos de Uso
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" onClick={(e) => { e.preventDefault(); console.log('Contato clicked'); }}>
                  Contato
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} HeroTransform. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
