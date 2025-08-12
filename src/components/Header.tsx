import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Globe, User, Facebook, Instagram, Twitter, MessageCircle } from "lucide-react";
import heroImage from "@/assets/chachapoyas-hero-banner.jpg";

const Header = () => {
  return (
    <header className="relative">
      {/* Banner principal */}
      <div className="relative h-[80vh] overflow-hidden">
        <img 
          src={heroImage} 
          alt="Ruinas de Chachapoyas en paisaje natural" 
          className="w-full h-full object-cover"
        />
        
        {/* Overlay oscuro */}
        <div className="absolute inset-0 bg-black/30"></div>
        
        {/* Contenido del banner */}
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl">
              <h1 className="text-5xl md:text-6xl font-bold text-chachapoyas-golden mb-4 font-barlow">
                ¡DONDE LA NATURALEZA
              </h1>
              <h1 className="text-5xl md:text-6xl font-bold text-chachapoyas-beige-light mb-6 font-barlow">
                ABRAZA LA HISTORIA!
              </h1>
              <Button className="bg-chachapoyas-brown-reddish hover:bg-chachapoyas-brown-reddish/90 text-chachapoyas-beige-light px-8 py-3 text-lg font-barlow">
                Ver más <span className="ml-2">→</span>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Barra de redes sociales lateral */}
        <div className="absolute right-6 top-1/2 transform -translate-y-1/2 flex flex-col space-y-4">
          {[Facebook, Instagram, Twitter, MessageCircle].map((Icon, index) => (
            <button 
              key={index}
              className="w-12 h-12 rounded-full bg-chachapoyas-beige-light/20 backdrop-blur-sm flex items-center justify-center text-chachapoyas-beige-light hover:bg-chachapoyas-brown-medium/30 transition-colors"
            >
              <Icon size={20} />
            </button>
          ))}
        </div>
      </div>
      
      {/* Menú de navegación */}
      <nav className="absolute top-6 right-6 z-10">
        <div className="bg-chachapoyas-beige-light/95 backdrop-blur-sm rounded-lg px-6 py-4 flex items-center space-x-6 shadow-lg">
          <a href="#" className="text-chachapoyas-brown-dark hover:text-chachapoyas-brown-reddish font-barlow font-medium transition-colors">
            Sobre la región
          </a>
          <a href="#" className="text-chachapoyas-brown-dark hover:text-chachapoyas-brown-reddish font-barlow font-medium transition-colors">
            Destinos
          </a>
          <a href="#" className="text-chachapoyas-brown-dark hover:text-chachapoyas-brown-reddish font-barlow font-medium transition-colors">
            Experiencias
          </a>
          <a href="#" className="text-chachapoyas-brown-dark hover:text-chachapoyas-brown-reddish font-barlow font-medium transition-colors">
            ¿Cómo llegar?
          </a>
          <a href="#" className="text-chachapoyas-brown-dark hover:text-chachapoyas-brown-reddish font-barlow font-medium transition-colors">
            Servicios turísticos
          </a>
          
          <div className="flex items-center space-x-3 border-l border-chachapoyas-brown-sand pl-6">
            <button className="flex items-center space-x-1 text-chachapoyas-brown-dark hover:text-chachapoyas-brown-reddish transition-colors">
              <Globe size={16} />
              <span className="font-barlow text-sm">ES</span>
            </button>
            <span className="text-chachapoyas-brown-sand">|</span>
            <button className="text-chachapoyas-brown-dark hover:text-chachapoyas-brown-reddish transition-colors">
              <span className="font-barlow text-sm">EN</span>
            </button>
            <button className="text-chachapoyas-brown-dark hover:text-chachapoyas-brown-reddish transition-colors">
              <Search size={18} />
            </button>
            <Button variant="outline" size="sm" className="border-chachapoyas-brown-dark text-chachapoyas-brown-dark hover:bg-chachapoyas-brown-dark hover:text-chachapoyas-beige-light font-barlow">
              <User size={16} className="mr-2" />
              Iniciar sesión
            </Button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;