import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";

const AgendaCaralSection = () => {
  // URLs de las imágenes y datos para la Agenda Caral
  const agendaItems = [
    {
      image: "https://whc.unesco.org/uploads/thumbs/site_1269_0016-360-360-20241106161004.jpg",
      title: "Conferencia 'Caral: Orígenes'",
      subtitle: "Descubre los secretos de la civilización."
    },
    {
      image: "https://whc.unesco.org/uploads/thumbs/site_1269_0001-360-360-20241106161122.jpg",
      title: "Taller de Cerámica Caral",
      subtitle: "Crea tu propia pieza inspirada en Caral."
    },
    {
      image: "https://whc.unesco.org/uploads/thumbs/site_1269_0006-360-360-20151105151633.jpg",
      title: "Expedición Arqueológica Áspero",
      subtitle: "Explora un sitio ceremonial milenario."
    },
    {
      image: "https://whc.unesco.org/uploads/thumbs/site_1269_0005-360-360-20151105151632.jpg",
      title: "Festival de la Música Ancestral",
      subtitle: "Revive los sonidos de Caral."
    },
    {
      image: "https://nesweip.com/boceto_larco/imagenes/CARAL.jpg",
      title: "Visita Guiada Ciudad Sagrada",
      subtitle: "Recorre el corazón de Caral."
    },
    {
      image: "https://nesweip.com/boceto_larco/imagenes/%C3%81SPERO.jpg",
      title: "Jornada de Campo en Áspero",
      subtitle: "Participa en excavaciones simuladas."
    },
    {
      image: "https://nesweip.com/boceto_larco/imagenes/VICHAMA.jpg",
      title: "Exposición Fotográfica Vichama",
      subtitle: "Capturas de la ciudad agropesquera."
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  // Define cuántas tarjetas son visibles a la vez en pantallas grandes
  const visibleCards = 4; // Para lg:grid-cols-4

  const goToNext = () => {
    // Solo avanzamos si aún quedan elementos para mostrar después del índice actual + el número de tarjetas visibles
    if (currentIndex < agendaItems.length - visibleCards) {
      setCurrentIndex((prevIndex) => prevIndex + 1);
    } else {
      // Opcional: si llegamos al final, podemos volver al principio
      setCurrentIndex(0);
    }
  };

  const goToPrev = () => {
    // Solo retrocedemos si no estamos en el primer elemento
    if (currentIndex > 0) {
      setCurrentIndex((prevIndex) => prevIndex - 1);
    } else {
      // Opcional: si estamos en el principio, podemos ir al final
      setCurrentIndex(agendaItems.length - visibleCards);
    }
  };

  // Calcula el ancho de cada tarjeta más el espacio para el transform
  // w-80 (320px) + gap-6 (24px) = 344px por elemento
  const cardWidth = 320; // Tailwind w-80
  const gapWidth = 24; // Tailwind gap-6
  const itemFullWidth = cardWidth + gapWidth; // 344px

  return (
    <section className="py-16 bg-chachapoyas-brown-dark"> {/* Fondo oscuro para esta sección */}
      <div className="container mx-auto px-4">
        {/* Título de sección "AGENDA CARAL" */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <img
              src="https://mundochachapoyas.pe/img/trama_experiencias.svg"
              alt="Decoración izquierda"
              className="w-80 h-20 object-contain"
            />
            <h2 className="text-4xl font-bold text-chachapoyas-beige-light mx-8 font-barlow whitespace-nowrap">
              AGENDA CARAL
            </h2>
            <img
              src="https://mundochachapoyas.pe/img/trama_experiencias.svg"
              alt="Decoración derecha"
              className="w-80 h-20 object-contain scale-x-[-1]"
            />
          </div>
          <p className="text-lg text-chachapoyas-beige-light/80 max-w-2xl mx-auto font-barlow">
            Explora las próximas actividades, eventos y novedades relacionadas con la Ciudad Sagrada de Caral.
            Planifica tu visita y no te pierdas las experiencias únicas que te ofrece la civilización más antigua de América.
          </p>
        </div>

        {/* Carrusel de agendaItems */}
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * itemFullWidth}px)`,
              // Asegura que las tarjetas estén en línea y no se envuelvan
              width: `${agendaItems.length * itemFullWidth}px`
            }}
          >
            {agendaItems.map((item, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-80 group cursor-pointer rounded-lg overflow-hidden border-2 border-chachapoyas-brown-sand hover:shadow-lg transition-all duration-300 mr-6" // mr-6 para el gap
              >
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/320x224/A0522D/FFFFFF?text=Imagen+no+disp." }}
                  />
                  <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-chachapoyas-brown-reddish/80 transition-colors">
                    <Heart size={18} />
                  </button>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
                <CardContent className="p-6 bg-card"> {/* Asegura que el CardContent tenga un fondo para que el texto sea legible */}
                  <h3 className="text-lg font-semibold text-chachapoyas-brown-dark mb-2 font-barlow">
                    {item.title}
                  </h3>
                  <p className="text-chachapoyas-beige-light/70 font-barlow text-sm">
                    {item.subtitle}
                  </p>
                </CardContent>
              </div>
            ))}
          </div>

          {/* Controles del carrusel */}
          <div className="flex items-center justify-center space-x-4 mt-8">
            <span className="text-chachapoyas-beige-light font-barlow text-lg">
              {currentIndex + 1} - {agendaItems.length}
            </span>
            <Button
              variant="outline"
              size="icon"
              onClick={goToPrev}
              className={`rounded-full border-chachapoyas-beige-light text-chachapoyas-beige-light transition-colors bg-transparent
                ${currentIndex === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-chachapoyas-beige-light hover:text-chachapoyas-brown-dark'}`}
              disabled={currentIndex === 0}
            >
              <ChevronLeft size={20} />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={goToNext}
              className={`rounded-full border-chachapoyas-beige-light text-chachapoyas-beige-light transition-colors bg-transparent
                ${currentIndex >= (agendaItems.length - visibleCards) ? 'opacity-50 cursor-not-allowed' : 'hover:bg-chachapoyas-beige-light hover:text-chachapoyas-brown-dark'}`}
              disabled={currentIndex >= (agendaItems.length - visibleCards)}
            >
              <ChevronRight size={20} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgendaCaralSection;
