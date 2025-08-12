import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Search, Globe, User, Facebook, Instagram, Twitter, MessageCircle, Youtube, Menu, X, Building2, BookOpen, Route, Brain, FileText, Store, BarChart3 } from "lucide-react";
import heroImage from "@/assets/chachapoyas-hero-banner.jpg"; // Asegúrate de que esta ruta de imagen sea accesible

// Mock para la función de traducción, asumiendo que usarás i18next o similar
const t = (key) => {
  const translations = {
    'nav.institucional': 'Institucional',
    'nav.quienes_somos': 'Quiénes Somos',
    'nav.organizacion': 'Organización',
    'nav.alta_direccion': 'Alta Dirección',
    'nav.directorio': 'Directorio',
    'nav.salas_tematicas': 'Salas Temáticas',
    'nav.experiencias': 'Experiencias',
    'nav.visitas_mediadas': 'Visitas Mediadas',
    'nav.talleres': 'Talleres',
    'nav.horarios_tarifas': 'Horarios y Tarifas',
    'nav.viajes_culturales': 'Viajes Culturales',
    'nav.ciudad_sagrada': 'Ciudad Sagrada',
    'nav.aspero': 'Áspero',
    'nav.vichama': 'Vichama',
    'nav.penico': 'Peñico',
  };
  return translations[key] || key; // Retorna la traducción o la clave si no se encuentra
};

// Definición de los elementos del menú
const menuItems = [
  {
    title: t('nav.institucional'),
    icon: Building2,
    items: [
      { title: t('nav.quienes_somos'), href: '/institucional/quienes-somos' },
      { title: t('nav.organizacion'), href: '/institucional/organizacion' },
      { title: t('nav.alta_direccion'), href: '/institucional/alta-direccion' },
      { title: t('nav.directorio'), href: '/institucional/directorio' },
    ]
  },
  {
    title: 'Museo Caral',
    icon: BookOpen,
    items: [
      { title: t('nav.salas_tematicas'), href: '/museo/salas-tematicas' },
      { title: t('nav.experiencias'), href: '/museo/experiencias' },
      { title: t('nav.visitas_mediadas'), href: '/museo/visitas-mediadas' },
      { title: t('nav.talleres'), href: '/museo/talleres' },
    ]
  },
  {
    title: 'Ruta Caral',
    icon: Route,
    items: [
      { title: t('nav.horarios_tarifas'), href: '/ruta/horarios-tarifas' },
      { title: t('nav.viajes_culturales'), href: '/ruta/viajes-culturales' },
      { title: t('nav.ciudad_sagrada'), href: '/ruta/ciudad-sagrada' },
      { title: t('nav.aspero'), href: '/ruta/aspero' },
      { title: t('nav.vichama'), href: '/ruta/vichama' },
      { title: t('nav.penico'), href: '/ruta/penico' },
    ]
  },
  {
    title: 'Conócenos',
    icon: Brain,
    items: [
      { title: 'Historia de Caral', href: '/conocenos/historia' },
      { title: 'Investigaciones', href: '/conocenos/investigaciones' },
      { title: 'Descubrimientos', href: '/conocenos/descubrimientos' },
      { title: 'Arqueología', href: '/conocenos/arqueologia' },
    ]
  },
  {
    title: 'Comunicación',
    icon: MessageCircle,
    items: [
      { title: 'Noticias', href: '/comunicacion/noticias' },
      { title: 'Prensa', href: '/comunicacion/prensa' },
      { title: 'Eventos', href: '/comunicacion/eventos' },
      { title: 'Boletines', href: '/comunicacion/boletines' },
    ]
  },
  {
    title: 'Publicaciones',
    icon: FileText,
    items: [
      { title: 'Libros', href: '/publicaciones/libros' },
      { title: 'Revistas', href: '/publicaciones/revistas' },
      { title: 'Artículos', href: '/publicaciones/articulos' },
      { title: 'Documentos', href: '/publicaciones/documentos' },
    ]
  },
  {
    title: 'Tienda Caral',
    icon: Store,
    href: '/tienda'
  },
  {
    title: 'Estadísticas',
    icon: BarChart3,
    items: [
      { title: 'Visitantes', href: '/estadisticas/visitantes' },
      { title: 'Investigación', href: '/estadisticas/investigacion' },
      { title: 'Impacto', href: '/estadisticas/impacto' },
    ]
  }
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSubMenu, setActiveSubMenu] = useState(null); // Para controlar submenús abiertos

  // Efecto para controlar el cambio de estilo al hacer scroll
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) { // Un umbral de 50px para activar el cambio de color
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Función para alternar la visibilidad del menú hamburguesa
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setActiveSubMenu(null); // Reiniciar submenús al cerrar/abrir el menú principal
  };

  // Función para alternar la visibilidad de los submenús
  const toggleSubMenu = (title) => {
    setActiveSubMenu(activeSubMenu === title ? null : title);
  };

  return (
    <header className="relative w-full">
      {/* Barra de navegación superior con Logo y Menú Hamburguesa */}
      <nav
        className={`fixed top-0 left-0 w-full z-20 py-4 px-8 flex items-center justify-between transition-all duration-300 ${
          scrolled ? "bg-chachapoyas-beige-light shadow-lg" : "bg-transparent"
        }`}
      >
        {/* Logo "MUNDO CHACHAPOYAS" */}
        <div className="flex items-center space-x-2">
          <span className={`font-barlow text-2xl font-bold ${scrolled ? 'text-chachapoyas-brown-dark' : 'text-chachapoyas-beige-light'}`}>MUNDO</span>
          <span className={`font-barlow text-2xl ${scrolled ? 'text-chachapoyas-brown-dark' : 'text-chachapoyas-beige-light'}`}>CHACHAPOYAS</span>
        </div>

        {/* Botón de menú hamburguesa (visible en todas las pantallas) */}
        <button
          onClick={toggleMenu}
          className={`p-2 rounded-md ${scrolled ? 'text-chachapoyas-brown-dark' : 'text-chachapoyas-beige-light'} hover:text-chachapoyas-brown-reddish transition-colors`}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* El menú de navegación de escritorio original se ha eliminado para usar el menú hamburguesa como principal */}
      </nav>

      {/* Menú desplegable lateral (sidebar) */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-xs bg-chachapoyas-brown-dark z-30 transform transition-transform duration-300 ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        } overflow-y-auto`} // Siempre visible, pero escondido por translate-x-full
      >
        <div className="flex justify-end p-6">
          <button onClick={toggleMenu} className="text-chachapoyas-beige-light hover:text-chachapoyas-brown-reddish">
            <X size={32} />
          </button>
        </div>
        <nav className="p-6">
          <ul className="space-y-4">
            {menuItems.map((item, index) => (
              <li key={index}>
                {item.items ? (
                  <>
                    <button
                      onClick={() => toggleSubMenu(item.title)}
                      className="flex items-center justify-between w-full text-chachapoyas-beige-light hover:text-chachapoyas-golden font-barlow text-lg py-2"
                    >
                      <span className="flex items-center">
                        {item.icon && <item.icon size={20} className="mr-3" />}
                        {item.title}
                      </span>
                      {/* Icono de flecha para indicar submenú */}
                      <span className={`text-chachapoyas-beige-light transition-transform duration-200 ${activeSubMenu === item.title ? 'rotate-180' : ''}`}>
                        ▼
                      </span>
                    </button>
                    {activeSubMenu === item.title && (
                      <ul className="ml-8 mt-2 space-y-2">
                        {item.items.map((subItem, subIndex) => (
                          <li key={subIndex}>
                            <a
                              href={subItem.href}
                              className="block text-chachapoyas-brown-sand hover:text-chachapoyas-golden font-barlow text-base"
                              onClick={() => setIsMenuOpen(false)} // Cerrar menú al hacer clic en un enlace
                            >
                              {subItem.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <a
                    href={item.href}
                    className="flex items-center text-chachapoyas-beige-light hover:text-chachapoyas-golden font-barlow text-lg py-2"
                    onClick={() => setIsMenuOpen(false)} // Cerrar menú al hacer clic en un enlace
                  >
                    {item.icon && <item.icon size={20} className="mr-3" />}
                    {item.title}
                  </a>
                )}
              </li>
            ))}
          </ul>

          {/* Iconos de idioma, búsqueda e iniciar sesión dentro del menú hamburguesa */}
          <div className="mt-8 pt-6 border-t border-chachapoyas-brown-sand">
            <div className="flex items-center space-x-4 mb-4">
              <button className="flex items-center space-x-1 text-chachapoyas-beige-light hover:text-chachapoyas-brown-reddish transition-colors">
                <Globe size={20} />
                <span className="font-barlow text-base">ES</span>
              </button>
              <span className="text-chachapoyas-brown-sand">|</span>
              <button className="text-chachapoyas-beige-light hover:text-chachapoyas-brown-reddish transition-colors">
                <span className="font-barlow text-base">EN</span>
              </button>
            </div>
            <button className="flex items-center space-x-2 text-chachapoyas-beige-light hover:text-chachapoyas-brown-reddish transition-colors mb-4">
              <Search size={20} />
              <span className="font-barlow text-base">Buscar</span>
            </button>
            <a href="#" className="text-chachapoyas-beige-light hover:text-chachapoyas-brown-reddish font-barlow font-medium text-base">
              Iniciar sesión
            </a>
          </div>
        </nav>
      </div>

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
          <div className="container mx-auto px-4 flex justify-between items-end h-full">
            <div className="max-w-2xl pb-20">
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
            <div className="flex space-x-2 items-end pb-8 pr-12">
              <img
                src="https://placehold.co/80x60/8B4513/FFFFFF?text=Thumb1"
                alt="Thumbnail 1"
                className="w-20 h-15 object-cover rounded-md border-2 border-chachapoyas-brown-reddish"
              />
              <img
                src="https://placehold.co/80x60/A0522D/FFFFFF?text=Thumb2"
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
          {[Facebook, Instagram, Twitter, MessageCircle, Youtube].map((Icon, index) => (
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
