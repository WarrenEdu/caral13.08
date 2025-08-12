import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Search } from "lucide-react";

// URLs de las nuevas imágenes para las tarjetas
const newImageUrls = [
  "https://whc.unesco.org/uploads/thumbs/site_1269_0016-360-360-20241106161004.jpg",
  "https://whc.unesco.org/uploads/thumbs/site_1269_0001-360-360-20241106161122.jpg",
  "https://whc.unesco.org/uploads/thumbs/site_1269_0006-360-360-20151105151633.jpg",
  "https://whc.unesco.org/uploads/thumbs/site_1269_0005-360-360-20151105151632.jpg",
  // La quinta imagen https://nesweip.com/boceto_larco/imagenes/%C3%81SPERO.jpg no se usa directamente en las 4 tarjetas actuales
  // Si deseas agregar una quinta tarjeta, puedes extender el array 'experiences'
];


const ExploreSection = () => {
  // Las URLs de las imágenes se han actualizado con las nuevas proporcionadas
  const experiences = [
    {
      image: newImageUrls[0],
      title: "Revash y casas de muesca",
      location: "Chachapoyas, Amazonas"
    },
    {
      image: newImageUrls[1],
      title: "Paraíso Artesanal Quelucas",
      location: "Luya, Amazonas"
    },
    {
      image: newImageUrls[2],
      title: "Refugio Colibrí Cola de Espátula",
      location: "Bongará, Amazonas"
    },
    {
      image: newImageUrls[3],
      title: "Juan el Osito",
      location: "Rodríguez de Mendoza, Amazonas"
    }
  ];

  return (
    <section className="py-16 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        {/* Sección de "Explora y descubre" con fondo de patrón y filtros */}
        <div
          className="bg-chachapoyas-brown-dark rounded-xl pt-8 pb-12 mb-12 relative overflow-hidden"
        >
          {/* Fondo de patrón para esta sección específica */}
          <div
            className="absolute inset-0 opacity-50" {/* <--- CAMBIO AQUÍ: opacity-50 */}
            style={{ backgroundImage: `url(https://mundochachapoyas.pe/img/TRAMA_2.svg)`, backgroundRepeat: 'repeat', backgroundSize: 'auto 100%' }}
          ></div>
          <div className="relative z-10"> {/* Contenido sobre el patrón */}
            {/* Título de sección "Explora y descubre" */}
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-chachapoyas-beige-light mb-6 font-barlow">
                Explora y descubre
              </h2>

              {/* Filtros de búsqueda */}
              <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-4">
                <Select>
                  <SelectTrigger className="w-60 bg-chachapoyas-beige-light border-chachapoyas-brown-sand text-chachapoyas-brown-dark font-barlow">
                    <SelectValue placeholder="Destino: Selecciona" />
                  </SelectTrigger>
                  <SelectContent className="bg-chachapoyas-beige-light border-chachapoyas-brown-sand">
                    <SelectItem value="chachapoyas">Chachapoyas</SelectItem>
                    <SelectItem value="luya">Luya</SelectItem>
                    <SelectItem value="bongara">Bongará</SelectItem>
                    <SelectItem value="rodriguez">Rodríguez de Mendoza</SelectItem>
                  </SelectContent>
                </Select>

                <Select>
                  <SelectTrigger className="w-60 bg-chachapoyas-beige-light border-chachapoyas-brown-sand text-chachapoyas-brown-dark font-barlow">
                    <SelectValue placeholder="Experiencia: Selecciona" />
                  </SelectTrigger>
                  <SelectContent className="bg-chachapoyas-beige-light border-chachapoyas-brown-sand">
                    <SelectItem value="arqueologia">Arqueología</SelectItem>
                    <SelectItem value="naturaleza">Naturaleza</SelectItem>
                    <SelectItem value="artesania">Artesanía</SelectItem>
                    <SelectItem value="aventura">Aventura</SelectItem>
                  </SelectContent>
                </Select>

                <Button className="bg-chachapoyas-brown-reddish hover:bg-chachapoyas-brown-reddish/90 text-chachapoyas-beige-light px-6 font-barlow rounded-md">
                  <Search size={18} className="mr-2" />
                  Buscar
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Título principal "Sobre Nosotros" */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            {/* Las imágenes de decoración se mantienen tal cual */}
            <img
              src="https://mundochachapoyas.pe/img/trama_experiencias.svg"
              alt="Decoración izquierda"
              className="w-72 h-18 object-contain"
            />
            <h3 className="text-5xl font-bold text-chachapoyas-brown-dark mx-8 font-barlow whitespace-nowrap">
              Sobre Nosotros
            </h3>
            <img
              src="https://mundochachapoyas.pe/img/trama_experiencias.svg"
              alt="Decoración derecha"
              className="w-72 h-18 object-contain scale-x-[-1]"
            />
          </div>
          <p className="text-xl text-chachapoyas-beige-light/80 font-barlow">
            Explora la naturaleza, vive la aventura
          </p>
        </div>

        {/* Grid de experiencias */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((experience, index) => (
            <Card key={index} className="group relative overflow-hidden bg-card border-chachapoyas-brown-sand hover:shadow-lg transition-all duration-300 rounded-lg">
              <div className="relative">
                <img
                  src={experience.image}
                  alt={experience.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-chachapoyas-brown-reddish/80 transition-colors">
                  <Heart size={18} />
                </button>
              </div>
              <CardContent className="p-6">
                <h4 className="text-lg font-semibold text-chachapoyas-brown-dark mb-2 font-barlow">
                  {experience.title}
                </h4>
                <p className="text-chachapoyas-beige-light/70 font-barlow text-sm">
                  {experience.location}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExploreSection;
