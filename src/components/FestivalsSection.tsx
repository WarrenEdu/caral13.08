import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import semanaTuristicaImage from "@/assets/semana-turistica.jpg";
import raymiLlaqtaImage from "@/assets/raymi-llaqta.jpg";
import virgenAsuntaImage from "@/assets/virgen-asunta.jpg";

const FestivalsSection = () => {
  const festivals = [
    {
      image: semanaTuristicaImage,
      title: "Semana turística Chachapoyas",
      subtitle: "Festival cultural anual"
    },
    {
      image: raymiLlaqtaImage,
      title: "Raymi Llaqta",
      subtitle: "Celebración ancestral"
    },
    {
      image: virgenAsuntaImage,
      title: "Fiesta Patronal Virgen Asunta",
      subtitle: "Tradición religiosa"
    },
    {
      image: semanaTuristicaImage,
      title: "Fiesta Patronal Señor de Gualamita",
      subtitle: "Devoción popular"
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Título de sección */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <img 
              src="/src/assets/trama-experiencias.svg" 
              alt="Decoración izquierda" 
              className="w-80 h-20 object-contain"
            />
            <h2 className="text-4xl font-bold text-chachapoyas-brown-dark mx-8 font-barlow whitespace-nowrap">
              FESTIVIDADES
            </h2>
            <img 
              src="/src/assets/trama-experiencias.svg" 
              alt="Decoración derecha" 
              className="w-80 h-20 object-contain scale-x-[-1]"
            />
          </div>
          <p className="text-lg text-chachapoyas-beige-light/80 max-w-2xl mx-auto font-barlow">
            Las festividades en Mundo Chachapoyas celebran la cultura, tradiciones locales y fervor religioso.
          </p>
        </div>
        
        {/* Carrusel de festividades */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {festivals.map((festival, index) => (
              <Card key={index} className="group relative overflow-hidden bg-card border-chachapoyas-brown-sand hover:shadow-lg transition-all duration-300">
                <div className="relative">
                  <img 
                    src={festival.image} 
                    alt={festival.title}
                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-chachapoyas-brown-reddish/80 transition-colors">
                    <Heart size={18} />
                  </button>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-chachapoyas-brown-dark mb-2 font-barlow">
                    {festival.title}
                  </h3>
                  <p className="text-chachapoyas-beige-light/70 font-barlow text-sm">
                    {festival.subtitle}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* Controles del carrusel */}
          <div className="flex items-center justify-center space-x-4 mt-8">
            <Button 
              variant="outline" 
              size="icon"
              className="rounded-full border-chachapoyas-brown-dark text-chachapoyas-brown-dark hover:bg-chachapoyas-brown-dark hover:text-chachapoyas-beige-light"
            >
              <ChevronLeft size={20} />
            </Button>
            <div className="flex space-x-2">
              {[1, 2, 3].map((dot) => (
                <div 
                  key={dot}
                  className={`w-2 h-2 rounded-full ${dot === 1 ? 'bg-chachapoyas-brown-reddish' : 'bg-chachapoyas-brown-sand'}`}
                ></div>
              ))}
            </div>
            <Button 
              variant="outline" 
              size="icon"
              className="rounded-full border-chachapoyas-brown-dark text-chachapoyas-brown-dark hover:bg-chachapoyas-brown-dark hover:text-chachapoyas-beige-light"
            >
              <ChevronRight size={20} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FestivalsSection;