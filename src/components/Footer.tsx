import { Button } from "@/components/ui/button";
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  MessageCircle, 
  MapPin, 
  Phone, 
  Mail, 
  Globe,
  Download
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-chachapoyas-brown-dark text-chachapoyas-beige-light">
      <div className="container mx-auto px-4 py-16">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Logo and social media */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-chachapoyas-golden font-barlow mb-4">
                MUNDO CHACHAPOYAS
              </h3>
              <p className="text-sm font-barlow opacity-90 mb-6">
                Donde la naturaleza abraza la historia
              </p>
            </div>
            
            <div className="flex space-x-3">
              {[Facebook, Instagram, Twitter, MessageCircle].map((Icon, index) => (
                <button 
                  key={index}
                  className="w-10 h-10 rounded-full bg-chachapoyas-brown-medium flex items-center justify-center text-chachapoyas-beige-light hover:bg-chachapoyas-brown-reddish transition-colors"
                >
                  <Icon size={18} />
                </button>
              ))}
            </div>
            
            <Button className="bg-chachapoyas-brown-reddish hover:bg-chachapoyas-brown-reddish/90 text-chachapoyas-beige-light font-barlow">
              <Download size={16} className="mr-2" />
              Descargar mapa turístico
            </Button>
          </div>
          
          {/* iPerú section */}
          <div>
            <h4 className="text-lg font-semibold font-barlow mb-4 text-chachapoyas-beige-light">
              ¡Perú!
            </h4>
            <div className="space-y-3 text-sm">
              <div className="space-y-2">
                <h5 className="font-medium font-barlow text-chachapoyas-golden">iPerú Chachapoyas</h5>
                <div className="flex items-start space-x-2 opacity-90">
                  <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                  <span className="font-barlow">Jr. Ortiz Arrieta 588, Chachapoyas</span>
                </div>
                <div className="flex items-center space-x-2 opacity-90">
                  <Phone size={14} />
                  <span className="font-barlow">+51 41 477292</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <h5 className="font-medium font-barlow text-chachapoyas-golden">iPerú Telecabinas Kuélap</h5>
                <div className="flex items-start space-x-2 opacity-90">
                  <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                  <span className="font-barlow">Estación Nuevo Tingo</span>
                </div>
                <div className="flex items-center space-x-2 opacity-90">
                  <Phone size={14} />
                  <span className="font-barlow">+51 984 417081</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Municipalities section */}
          <div>
            <h4 className="text-lg font-semibold font-barlow mb-4 text-chachapoyas-beige-light">
              Municipalidades
            </h4>
            <div className="space-y-3 text-sm">
              <div className="space-y-2">
                <h5 className="font-medium font-barlow text-chachapoyas-golden">Municipalidad Provincial de Chachapoyas</h5>
                <div className="flex items-start space-x-2 opacity-90">
                  <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                  <span className="font-barlow">Jr. Amazonas 1053, Chachapoyas</span>
                </div>
                <div className="flex items-center space-x-2 opacity-90">
                  <Phone size={14} />
                  <span className="font-barlow">+51 41 477506</span>
                </div>
                <div className="flex items-center space-x-2 opacity-90">
                  <Mail size={14} />
                  <span className="font-barlow">info@munichachapoyas.gob.pe</span>
                </div>
                <div className="flex items-center space-x-2 opacity-90">
                  <Globe size={14} />
                  <span className="font-barlow">www.munichachapoyas.gob.pe</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <h5 className="font-medium font-barlow text-chachapoyas-golden">Municipalidad Provincial de Luya</h5>
                <div className="flex items-start space-x-2 opacity-90">
                  <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                  <span className="font-barlow">Jr. 2 de Mayo 301, Lamud</span>
                </div>
                <div className="flex items-center space-x-2 opacity-90">
                  <Phone size={14} />
                  <span className="font-barlow">+51 41 830014</span>
                </div>
                <div className="flex items-center space-x-2 opacity-90">
                  <Mail size={14} />
                  <span className="font-barlow">alcaldia@muniluya.gob.pe</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Help and links section */}
          <div>
            <h4 className="text-lg font-semibold font-barlow mb-4 text-chachapoyas-beige-light">
              Enlaces de interés
            </h4>
            <div className="space-y-3 text-sm">
              <div className="space-y-2">
                <h5 className="font-medium font-barlow text-chachapoyas-golden">Páginas de ayuda</h5>
                <ul className="space-y-1 opacity-90">
                  <li><a href="#" className="font-barlow hover:text-chachapoyas-golden transition-colors">Región Amazonas</a></li>
                  <li><a href="#" className="font-barlow hover:text-chachapoyas-golden transition-colors">Información Adicional para el turista</a></li>
                  <li><a href="#" className="font-barlow hover:text-chachapoyas-golden transition-colors">Andén de Contenido</a></li>
                </ul>
              </div>
              
              <div className="space-y-2">
                <h5 className="font-medium font-barlow text-chachapoyas-golden">Legal</h5>
                <ul className="space-y-1 opacity-90">
                  <li><a href="#" className="font-barlow hover:text-chachapoyas-golden transition-colors">Términos y Condiciones</a></li>
                  <li><a href="#" className="font-barlow hover:text-chachapoyas-golden transition-colors">Políticas de privacidad</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom footer */}
        <div className="border-t border-chachapoyas-brown-medium pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm opacity-80">
            <p className="font-barlow">
              © 2024 Mundo Chachapoyas. Todos los derechos reservados.
            </p>
            <p className="font-barlow">
              Desarrollado con ❤️ para promover el turismo en Amazonas
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;