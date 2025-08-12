import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import kuelapImage from "@/assets/kuelap.jpg";
import goctaImage from "@/assets/gocta-waterfall.jpg";

const DestinationsSection = () => {
  const destinations = [
    {
      image: kuelapImage,
      name: "Kuelap",
      description: "Fortaleza preincaica conocida como el 'Machu Picchu del norte'"
    },
    {
      image: goctaImage,
      name: "Gocta",
      description: "Una de las cataratas más altas del mundo"
    }
  ];

  return (
    <section className="py-16 bg-chachapoyas-brown-sand/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Contenido de texto */}
          <div>
            <h2 className="text-4xl font-bold text-chachapoyas-brown-dark mb-6 font-barlow">
              DESTINOS
            </h2>
            <p className="text-lg text-chachapoyas-beige-light/80 leading-relaxed font-barlow">
              Mundo Chachapoyas ofrece una fusión de destinos cautivadores: desde una nutrida 
              herencia milenaria reflejada en sus sitios arqueológicos, hasta sus impresionantes 
              maravillas naturales, cada destino promete una aventura única.
            </p>
          </div>
          
          {/* Carrusel de destinos */}
          <div className="relative">
            <div className="flex space-x-6 overflow-hidden">
              {destinations.map((destination, index) => (
                <div 
                  key={index}
                  className="flex-shrink-0 w-80 group cursor-pointer"
                >
                  <div className="relative overflow-hidden rounded-lg">
                    <img 
                      src={destination.image}
                      alt={destination.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-2xl font-bold font-barlow mb-1">
                        {destination.name}
                      </h3>
                      <p className="text-sm opacity-90 font-barlow">
                        {destination.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Controles del carrusel */}
            <div className="flex items-center justify-center space-x-4 mt-6">
              <Button 
                variant="outline" 
                size="icon"
                className="rounded-full border-chachapoyas-brown-dark text-chachapoyas-brown-dark hover:bg-chachapoyas-brown-dark hover:text-chachapoyas-beige-light"
              >
                <ChevronLeft size={20} />
              </Button>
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
      </div>
    </section>
  );
};

export default DestinationsSection;