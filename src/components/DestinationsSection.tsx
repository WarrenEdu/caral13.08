import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useState } from "react"; // Asegúrate de importar useState

const NewsSection = () => {
  const newsItems = [
    {
      image: "https://nesweip.com/boceto_larco/imagenes/01_NOTICIA_PE%C3%91ICO.jpg",
      name: "Peñico: Descubre su encanto",
      description: "Explora la riqueza cultural e histórica de Peñico."
    },
    {
      image: "https://nesweip.com/boceto_larco/imagenes/02_NOTICIA_PE%C3%91ICO.jpg",
      name: "Arqueología en Peñico",
      description: "Nuevos hallazgos revelan secretos ancestrales de la región."
    },
    {
      image: "https://nesweip.com/boceto_larco/imagenes/03_NOTICIA_TESORO.png",
      name: "El Tesoro de la Cultura",
      description: "La importancia de preservar nuestro patrimonio milenario."
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % newsItems.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + newsItems.length) % newsItems.length);
  };

  // Determinar los elementos visibles en el carrusel (siempre 2 visibles)
  const getVisibleItems = () => {
    const items = [];
    if (newsItems.length === 0) return items;

    // Primer elemento visible
    items.push(newsItems[currentIndex]);

    // Segundo elemento visible
    if (newsItems.length > 1) {
      items.push(newsItems[(currentIndex + 1) % newsItems.length]);
    }
    return items;
  };

  return (
    <section className="py-16 bg-chachapoyas-brown-dark"> {/* Fondo oscuro para esta sección */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Contenido de texto */}
          <div>
            <h2 className="text-4xl font-bold text-chachapoyas-beige-light mb-6 font-barlow">
              NOTICIAS
            </h2>
            <p className="text-lg text-chachapoyas-beige-light leading-relaxed font-barlow">
              Mantente al día con las últimas noticias y descubrimientos sobre la Ciudad Sagrada de Caral.
              Aquí encontrarás los avances en las investigaciones arqueológicas, eventos culturales,
              y novedades que resaltan la importancia de este Patrimonio de la Humanidad.
            </p>
          </div>

          {/* Carrusel de noticias */}
          <div className="relative flex items-center justify-center">
            {/* Contenedor principal del carrusel */}
            <div className="flex space-x-6 overflow-hidden w-full lg:w-[calc(2*320px + 24px)]" style={{ scrollSnapType: 'x mandatory' }}> {/* Ancho fijo para 2 tarjetas + gap */}
              {getVisibleItems().map((item, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-80 group cursor-pointer rounded-lg overflow-hidden border-2 border-chachapoyas-brown-sand hover:border-chachapoyas-golden transition-all duration-300"
                  style={{ scrollSnapAlign: 'start' }}
                >
                  <div className="relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/320x256/A0522D/FFFFFF?text=Imagen+no+disp." }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-2xl font-bold font-barlow mb-1">
                        {item.name}
                      </h3>
                      {/* La descripción se muestra en las tarjetas de noticias */}
                      <p className="text-sm opacity-90 font-barlow">
                        {item.description}
                      </p>
                    </div>
                    {/* Icono de corazón en la esquina superior derecha de la tarjeta */}
                    <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-chachapoyas-brown-reddish/80 transition-colors">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-heart"
                      >
                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Controles del carrusel */}
            <div className="absolute -bottom-10 right-0 flex items-center space-x-4">
              <span className="text-chachapoyas-beige-light font-barlow text-lg">{currentIndex + 1} - {newsItems.length}</span>
              <Button
                variant="outline"
                size="icon"
                onClick={goToPrev}
                className="rounded-full border-chachapoyas-beige-light text-chachapoyas-beige-light hover:bg-chachapoyas-beige-light hover:text-chachapoyas-brown-dark transition-colors bg-transparent"
              >
                <ChevronLeft size={20} />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={goToNext}
                className="rounded-full border-chachapoyas-beige-light text-chachapoyas-beige-light hover:bg-chachapoyas-beige-light hover:text-chachapoyas-brown-dark transition-colors bg-transparent"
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

export default NewsSection;
