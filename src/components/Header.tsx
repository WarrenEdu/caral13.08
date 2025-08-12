import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"; // No se usa directamente en este componente, pero se mantiene como estaba
import { Search, Globe, User, Facebook, Instagram, Twitter, MessageCircle, Youtube } from "lucide-react";
import heroImage from "@/assets/chachapoyas-hero-banner.jpg"; // Asegúrate de que esta ruta de imagen sea accesible

const Header = () => {
  return (
    <header className="relative w-full">
      {/* Barra de navegación superior con Logo y Menú */}
      <nav className="absolute top-0 left-0 w-full z-20 bg-chachapoyas-beige-light shadow-lg py-4 px-8 flex items-center justify-between rounded-b-lg">
        {/* Logo "MUNDO CHACHAPOYAS" */}
        <div className="flex items-center space-x-2">
          {/* Se asume una imagen de logo o texto estilizado para "MUNDO CHACHAPOYAS" */}
          <span className="text-chachapoyas-brown-dark font-barlow text-2xl font-bold">MUNDO</span>
          <span className="text-chachapoyas-brown-dark font-barlow text-2xl">CHACHAPOYAS</span>
        </div>

        {/* Elementos del menú e iconos */}
        <div className="flex items-center space-x-6">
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

          {/* Iconos de idioma, búsqueda e iniciar sesión */}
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
            {/* "Iniciar sesión" como un simple enlace de texto según la imagen */}
            <a href="#" className="text-chachapoyas-brown-dark hover:text-chachapoyas-brown-reddish font-barlow font-medium transition-colors">
              Iniciar sesión
            </a>
          </div>
        </div>
      </nav>

      {/* Sección principal del banner */}
      <div className="relative h-[80vh] overflow-hidden pt-[72px]"> {/* Se añadió padding-top para la barra de navegación fija */}
        <img
          src={heroImage}
          alt="Ruinas de Chachapoyas en paisaje natural"
          className="w-full h-full object-cover"
        />

        {/* Capa oscura */}
        <div className="absolute inset-0 bg-black/30"></div>

        {/* Contenido del banner */}
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4 flex justify-between items-end h-full"> {/* Se ajustó para las miniaturas inferiores derechas */}
            <div className="max-w-2xl pb-20"> {/* Se añadió padding-bottom para elevar el contenido */}
              <h1 className="text-5xl md:text-6xl font-bold text-chachapoyas-golden font-barlow leading-tight">
                ¡DONDE LA NATURALEZA
              </h1>
              <h1 className="text-5xl md:text-6xl font-bold text-chachapoyas-beige-light mb-6 font-barlow leading-tight">
                ABRAZA LA HISTORIA!
              </h1>
              <Button className="bg-chachapoyas-brown-reddish hover:bg-chachapoyas-brown-reddish/90 text-chachapoyas-beige-light px-8 py-3 text-lg font-barlow rounded-md">
                Ver más <span className="ml-2">→</span>
              </Button>
              {/* Nuevo contenido de texto debajo del botón */}
              <div className="mt-8">
                <p className="text-chachapoyas-beige-light font-barlow text-sm mb-2">
                  Herencia cultural y tradicional
                </p>
                <p className="text-chachapoyas-beige-light font-barlow text-base">
                  Explora nuestras tradiciones, historia y costumbres únicas <br />
                  que han forjado nuestra identidad. Descubre la riqueza de <br />
                  nuestra herencia cultural y las historias que nos distinguen.
                </p>
              </div>
            </div>

            {/* Miniaturas de imagen en la parte inferior derecha */}
            <div className="flex space-x-2 items-end pb-8 pr-12"> {/* Se ajustó el padding para la posición */}
              <img
                src="https://placehold.co/80x60/8B4513/FFFFFF?text=Thumb1" // Marcador de posición para miniatura 1
                alt="Thumbnail 1"
                className="w-20 h-15 object-cover rounded-md border-2 border-chachapoyas-brown-reddish"
              />
              <img
                src="https://placehold.co/80x60/A0522D/FFFFFF?text=Thumb2" // Marcador de posición para miniatura 2
                alt="Thumbnail 2"
                className="w-20 h-15 object-cover rounded-md border-2 border-chachapoyas-brown-reddish"
              />
              <span className="text-chachapoyas-beige-light font-barlow text-lg self-center mb-1">
                2-3
              </span>
            </div>
          </div>
        </div>

        {/* Barra de redes sociales lateral (fija a la derecha) */}
        <div className="absolute right-6 top-1/2 transform -translate-y-1/2 flex flex-col space-y-4 z-10">
          {[Facebook, Instagram, Twitter, MessageCircle, Youtube].map((Icon, index) => ( // Se añadió Youtube para TikTok
            <button
              key={index}
              className="w-12 h-12 rounded-full bg-chachapoyas-beige-light flex items-center justify-center text-chachapoyas-brown-medium hover:bg-chachapoyas-brown-sand transition-colors shadow-md"
            >
              <Icon size={20} />
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
