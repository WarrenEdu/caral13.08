import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Search, Globe, User, Facebook, Instagram, Twitter, MessageCircle, Youtube, Menu, X, Building2, BookOpen, Route, Brain, FileText, Store, BarChart3, ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";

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

// Definición de los elementos del menú (compartido para móvil y escritorio)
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
      { title: 'Ciudad Sagrada', href: '/ruta/ciudad-sagrada' },
      { title: 'Áspero', href: '/ruta/aspero' },
      { title: 'Vichama', href: '/ruta/vichama' },
      { title: 'Peñico', href: '/ruta/penico' },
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

// URLs de las imágenes para el carrusel del banner
const bannerImages = [
  "https://nesweip.com/boceto_larco/imagenes/PE%C3%91ICO_BANNER.jpg",
  "https://nesweip.com/boceto_larco/imagenes/%C3%81SPERO_BANNER.jpg",
  "https://nesweip.com/boceto_larco/imagenes/VICHAMA-BANNER.jpg",
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSubMenu, setActiveSubMenu] = useState(null); // Para submenús móviles
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);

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

  // Efecto para el carrusel automático
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBannerIndex((prevIndex) =>
        (prevIndex + 1) % bannerImages.length
      );
    }, 5000); // Cambia de imagen cada 5 segundos

    return () => clearInterval(interval);
  }, [bannerImages.length]);

  // Función para ir a la siguiente imagen del carrusel
  const goToNextBanner = () => {
    setCurrentBannerIndex((prevIndex) => (prevIndex + 1) % bannerImages.length);
  };

  // Función para ir a la imagen anterior del carrusel
  const goToPrevBanner = () => {
    setCurrentBannerIndex((prevIndex) =>
      (prevIndex - 1 + bannerImages.length) % bannerImages.length
    );
  };

  // Función para alternar la visibilidad del menú hamburguesa (móvil)
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setActiveSubMenu(null); // Reiniciar submenús al cerrar/abrir el menú principal
  };

  // Función para alternar la visibilidad de los submenús (móvil)
  const toggleSubMenu = (title) => {
    setActiveSubMenu(activeSubMenu === title ? null : title);
  };

  return (
    <header className="relative w-full">
      {/* Barra de navegación superior con Logo y Menú */}
      <nav
        className={`fixed top-0 left-0 w-full z-20 py-4 px-8 flex items-center justify-between transition-all duration-300 rounded-b-lg ${
          scrolled ? "bg-chachapoyas-beige-light shadow-lg" : "bg-transparent"
        }`}
      >
        {/* Logo de imagen */}
        <div className="flex items-center">
          <img
            src="https://nesweip.com/boceto_larco/imagenes/LOGOTIPO-ZAC.png"
            alt="Mundo Chachapoyas Logo"
            className="h-10 w-auto" // Ajusta el tamaño del logo
          />
        </div>

        {/* Menú de navegación para escritorio (visible en pantallas grandes) */}
        <div className="hidden lg:flex items-center space-x-6">
          {menuItems.map((item, index) => (
            <div key={index} className="relative group">
              {item.items ? (
                <>
                  <a
                    href="#" // Puedes hacer que el enlace principal sea navegable si no tiene submenús, o un '#' si solo es un disparador
                    className={`flex items-center font-barlow font-medium transition-colors py-2 ${scrolled ? 'text-chachapoyas-brown-dark hover:text-chachapoyas-brown-reddish' : 'text-chachapoyas-beige-light hover:text-chachapoyas-golden'}`}
                  >
                    {item.title} <ChevronDown size={14} className="ml-1 transition-transform duration-200 group-hover:rotate-180" />
                  </a>
                  {/* Submenú desplegable */}
                  <div className="absolute left-0 mt-2 w-48 bg-chachapoyas-beige-light rounded-md shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform scale-95 group-hover:scale-100 origin-top">
                    {item.items.map((subItem, subIndex) => (
                      <a
                        key={subIndex}
                        href={subItem.href}
                        className="block px-4 py-2 text-sm text-chachapoyas-brown-dark hover:bg-chachapoyas-brown-sand hover:text-chachapoyas-beige-light font-barlow"
                      >
                        {subItem.title}
                      </a>
                    ))}
                  </div>
                </>
              ) : (
                <a
                  href={item.href}
                  className={`font-barlow font-medium transition-colors py-2 ${scrolled ? 'text-chachapoyas-brown-dark hover:text-chachapoyas-brown-reddish' : 'text-chachapoyas-beige-light hover:text-chachapoyas-golden'}`}
                >
                  {item.title}
                </a>
              )}
            </div>
          ))}

          {/* Iconos de idioma, búsqueda e iniciar sesión para escritorio */}
          <div className="flex items-center space-x-3 border-l border-chachapoyas-brown-sand pl-6">
            <button className={`flex items-center space-x-1 transition-colors ${scrolled ? 'text-chachapoyas-brown-dark hover:text-chachapoyas-brown-reddish' : 'text-chachapoyas-beige-light hover:text-chachapoyas-golden'}`}>
              <Globe size={16} />
              <span className="font-barlow text-sm">ES</span>
            </button>
            <span className={`font-barlow ${scrolled ? 'text-chachapoyas-brown-sand' : 'text-chachapoyas-beige-light'}`}>|</span>
            <button className={`transition-colors ${scrolled ? 'text-chachapoyas-brown-dark hover:text-chachapoyas-brown-reddish' : 'text-chachapoyas-beige-light hover:text-chachapoyas-golden'}`}>
              <span className="font-barlow text-sm">EN</span>
            </button>
            <button className={`transition-colors ${scrolled ? 'text-chachapoyas-brown-dark hover:text-chachapoyas-brown-reddish' : 'text-chachapoyas-beige-light hover:text-chachapoyas-golden'}`}>
              <Search size={18} />
            </button>
            <a href="#" className={`font-barlow font-medium transition-colors ${scrolled ? 'text-chachapoyas-brown-dark hover:text-chachapoyas-brown-reddish' : 'text-chachapoyas-beige-light hover:text-chachapoyas-golden'}`}>
              Iniciar sesión
            </a>
          </div>
        </div>

        {/* Botón de menú hamburguesa (visible en pantallas pequeñas) */}
        <button
          onClick={toggleMenu}
          className={`lg:hidden p-2 rounded-md ${scrolled ? 'text-chachapoyas-brown-dark' : 'text-chachapoyas-beige-light'} hover:text-chachapoyas-brown-reddish transition-colors`}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Menú desplegable lateral (sidebar) para móvil */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-xs bg-chachapoyas-brown-dark z-30 transform transition-transform duration-300 ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        } overflow-y-auto`}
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
                              onClick={() => setIsMenuOpen(false)}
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
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.icon && <item.icon size={20} className="mr-3" />}
                    {item.title}
                  </a>
                )}
              </li>
            ))}
          </ul>

          {/* Iconos de idioma, búsqueda e iniciar sesión dentro del menú hamburguesa para móvil */}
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

      {/* Sección principal del banner con carrusel */}
      <div className="relative h-[80vh] overflow-hidden pt-[72px]">
        {bannerImages.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Banner imagen ${index + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              index === currentBannerIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Capa oscura */}
        <div className="absolute inset-0 bg-black/30"></div>

        {/* Controles de navegación del carrusel */}
        <button
          onClick={goToPrevBanner}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full z-10 hover:bg-black/70 transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={goToNextBanner}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full z-10 hover:bg-black/70 transition-colors"
        >
          <ChevronRight size={24} />
        </button>

        {/* Contenido del banner */}
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4 flex justify-between items-end h-full">
            <div className="max-w-2xl pb-20">
              <h1 className="text-5xl md:text-6xl font-bold text-chachapoyas-golden font-barlow leading-tight">
                LA ZONA ARQUEOLÓGICA CARAL
              </h1>
              <h1 className="text-5xl md:text-6xl font-bold text-chachapoyas-beige-light mb-6 font-barlow leading-tight">
                PATRIMONIO DE LA HUMANIDAD
              </h1> {/* Puedes ajustar este subtítulo si deseas */}
              <Button className="bg-chachapoyas-brown-reddish hover:bg-chachapoyas-brown-reddish/90 text-chachapoyas-beige-light px-8 py-3 text-lg font-barlow rounded-md">
                Ver más <span className="ml-2">→</span>
              </Button>
              {/* Nuevo contenido de texto descriptivo sobre Caral */}
              <div className="mt-8">
                <p className="text-chachapoyas-beige-light font-barlow text-base">
                  Descubre Caral, la civilización más antigua de América. <br />
                  Un tesoro milenario que nos conecta con los orígenes de <br />
                  nuestra historia y cultura en un entorno natural impresionante.
                </p>
              </div>
            </div>

            {/* Miniaturas de imagen en la parte inferior derecha con interactividad */}
            <div className="flex space-x-2 items-end pb-8 pr-12">
              {bannerImages.map((imgSrc, idx) => (
                <img
                  key={idx}
                  src={imgSrc} // Usando las imágenes reales como miniaturas
                  alt={`Thumbnail ${idx + 1}`}
                  className={`w-20 h-15 object-cover rounded-md cursor-pointer transition-all duration-300 ${
                    idx === currentBannerIndex
                      ? "border-2 border-chachapoyas-golden scale-105" // Borde dorado para la activa
                      : "border-2 border-transparent hover:border-chachapoyas-brown-reddish/50" // Efecto hover para las inactivas
                  }`}
                  onClick={() => setCurrentBannerIndex(idx)} // Cambiar el banner al hacer clic
                />
              ))}
              <span className="text-chachapoyas-beige-light font-barlow text-lg self-center mb-1">
                {currentBannerIndex + 1}-{bannerImages.length}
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
