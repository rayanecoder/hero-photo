import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import womanBefore from "@assets/generated_images/Woman_before_transformation_headshot_1a3ef9d5.png";
import womanAfter from "@assets/generated_images/Wonder_Woman_transformation_result_5b66588f.png";
import manBefore from "@assets/generated_images/Man_before_transformation_headshot_e1177612.png";
import manAfter from "@assets/generated_images/Batman_transformation_result_7948f33f.png";
import youngManBefore from "@assets/generated_images/Young_man_before_transformation_54db32c2.png";
import youngManAfter from "@assets/generated_images/Spider-Man_transformation_result_c71f0eb9.png";

export default function TransformationGallery() {
  const transformations = [
    {
      id: 1,
      before: womanBefore,
      after: womanAfter,
      hero: "Mulher Maravilha",
      color: "from-chart-2 to-destructive",
    },
    {
      id: 2,
      before: manBefore,
      after: manAfter,
      hero: "Batman",
      color: "from-gray-700 to-gray-900",
    },
    {
      id: 3,
      before: youngManBefore,
      after: youngManAfter,
      hero: "Homem-Aranha",
      color: "from-chart-2 to-primary",
    },
  ];

  return (
    <section className="py-24 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4 text-foreground">
            Transformações Épicas
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Veja a magia da nossa IA em ação. Resultados reais de clientes satisfeitos.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {transformations.map((item) => (
            <Card 
              key={item.id} 
              className="overflow-hidden hover-elevate transition-all duration-300" 
              data-testid={`card-transformation-${item.id}`}
            >
              <CardContent className="p-0">
                <div className="grid grid-cols-2 gap-0">
                  <div className="relative">
                    <img 
                      src={item.before} 
                      alt="Antes" 
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute bottom-2 left-2">
                      <Badge variant="secondary" className="text-xs">Antes</Badge>
                    </div>
                  </div>
                  <div className="relative">
                    <img 
                      src={item.after} 
                      alt="Depois" 
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute bottom-2 right-2">
                      <Badge className="text-xs bg-primary">Depois</Badge>
                    </div>
                  </div>
                </div>
                <div className={`p-4 bg-gradient-to-r ${item.color} text-white text-center`}>
                  <p className="font-heading font-semibold text-lg">{item.hero}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
