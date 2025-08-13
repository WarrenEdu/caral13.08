import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Check } from "lucide-react";
import hikingImage from "@/assets/hiking-trail.jpg";

const TipsAndContactSection = () => {
  return (
    <section className="relative min-h-screen">
      {/* Imagen de fondo para la sección de tips */}
      <div 
        className="relative h-screen bg-cover bg-center flex items-end"
        style={{ backgroundImage: `url(${hikingImage})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        
        {/* Tips section */}
        <div className="relative z-10 w-full">
          <div className="container mx-auto px-4 pb-16">
            <div className="max-w-md ml-auto bg-chachapoyas-beige-light/95 backdrop-blur-sm rounded-lg p-8">
              <h3 className="text-2xl font-bold text-chachapoyas-brown-dark mb-4 font-barlow">
                Tips
              </h3>
              <h4 className="text-lg font-semibold text-chachapoyas-brown-dark mb-4 font-barlow">
                Explora las rutas menos transitadas.
              </h4>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-chachapoyas-golden flex items-center justify-center flex-shrink-0 mt-1">
                  <Check size={14} className="text-white" />
                </div>
                <p className="text-chachapoyas-brown-dark font-barlow leading-relaxed">
                  Descubre lugares únicos alejado del bullicio de las ciudades, sumérgete en un mundo 
                  lleno de aventura y momentos por descubrir.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Contact form section */}
      <div className="bg-chachapoyas-brown-sand/30 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-center mb-12">
              <img 
                src="https://mundochachapoyas.pe/img/trama_experiencias.svg" 
                alt="Decoración izquierda" 
                className="w-80 h-20 object-contain"
              />
              <h2 className="text-4xl font-bold text-chachapoyas-brown-dark mx-8 font-barlow whitespace-nowrap">
                CONTACTANOS
              </h2>
              <img 
                src="https://mundochachapoyas.pe/img/trama_experiencias.svg" 
                alt="Decoración derecha" 
                className="w-80 h-20 object-contain scale-x-[-1]"
              />
            </div>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="nombre" className="text-chachapoyas-brown-dark font-barlow font-medium">
                    Nombre completo
                  </Label>
                  <Input 
                    id="nombre"
                    placeholder="Ingresa tu nombre completo"
                    className="bg-background border-chachapoyas-brown-sand text-chachapoyas-brown-dark font-barlow"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-chachapoyas-brown-dark font-barlow font-medium">
                    Correo electrónico
                  </Label>
                  <Input 
                    id="email"
                    type="email"
                    placeholder="tu@correo.com"
                    className="bg-background border-chachapoyas-brown-sand text-chachapoyas-brown-dark font-barlow"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="telefono" className="text-chachapoyas-brown-dark font-barlow font-medium">
                    Teléfono
                  </Label>
                  <Input 
                    id="telefono"
                    placeholder="+51 999 999 999"
                    className="bg-background border-chachapoyas-brown-sand text-chachapoyas-brown-dark font-barlow"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="destino" className="text-chachapoyas-brown-dark font-barlow font-medium">
                    Destino de interés
                  </Label>
                  <Input 
                    id="destino"
                    placeholder="¿Qué te gustaría visitar?"
                    className="bg-background border-chachapoyas-brown-sand text-chachapoyas-brown-dark font-barlow"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="mensaje" className="text-chachapoyas-brown-dark font-barlow font-medium">
                  Mensaje
                </Label>
                <Textarea 
                  id="mensaje"
                  placeholder="Cuéntanos sobre tu viaje ideal..."
                  rows={4}
                  className="bg-background border-chachapoyas-brown-sand text-chachapoyas-brown-dark font-barlow resize-none"
                />
              </div>
              
              <div className="text-center">
                <Button 
                  type="submit"
                  className="bg-chachapoyas-brown-reddish hover:bg-chachapoyas-brown-reddish/90 text-chachapoyas-beige-light px-12 py-3 text-lg font-barlow"
                >
                  Enviar mensaje
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TipsAndContactSection;