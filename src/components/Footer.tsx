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
              <img 
                src="https://nesweip.com/boceto_larco/imagenes/LOGOTIPO-ZAC.png" 
                alt="Logo Zona Arqueológica Caral" 
                className="w-48 h-auto mb-4"
              />
              <p className="text-sm font-barlow opacity-90 mb-6">
                Caral: La civilización que nos dio origen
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
              Descargar material informativo
            </Button>
          </div>
          
          {/* ZAC - Caral section */}
          <div>
            <h4 className="text-lg font-semibold font-barlow mb-4 text-chachapoyas-beige-light">
              Zona Arqueológica Caral (ZAC)
            </h4>
            <div className="space-y-3 text-sm">
              <div className="space-y-2">
                <h5 className="font-medium font-barlow text-chachapoyas-golden">Oficina Central ZAC</h5>
                <div className="flex items-start space-x-2 opacity-90">
                  <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                  <span className="font-barlow">Av. Las Lomas de la Molina Vieja 110</span>
                </div>
                <div className="flex items-center space-x-2 opacity-90">
                  <Phone size={14} />
                  <span className="font-barlow">+51 1 2052517</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <h5 className="font-medium font-barlow text-chachapoyas-golden">Sede Caral</h5>
                <div className="flex items-start space-x-2 opacity-90">
                  <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                  <span className="font-barlow">Valle de Supe, Barranca, Lima</span>
                </div>
                <div className="flex items-center space-x-2 opacity-90">
                  <Phone size={14} />
                  <span className="font-barlow">+51 955 869480</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Links section */}
          <div>
            <h4 className="text-lg font-semibold font-barlow mb-4 text-chachapoyas-beige-light">
              Enlaces de interés
            </h4>
            <div className="space-y-3 text-sm">
              <div className="space-y-2">
                <ul className="space-y-1 opacity-90">
                  <li><a href="https://www.zonacaral.gob.pe/" target="_blank" rel="noopener noreferrer" className="font-barlow hover:text-chachapoyas-golden transition-colors">Sitio web oficial</a></li>
                  <li><a href="https://whc.unesco.org/es/list/1269/" target="_blank" rel="noopener noreferrer" className="font-barlow hover:text-chachapoyas-golden transition-colors">Caral en UNESCO</a></li>
                  <li><a href="#" className="font-barlow hover:text-chachapoyas-golden transition-colors">Noticias y Eventos</a></li>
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
          
          {/* Help and links section */}
          <div>
            <h4 className="text-lg font-semibold font-barlow mb-4 text-chachapoyas-beige-light">
              Descubre Caral
            </h4>
            <div className="space-y-3 text-sm">
              <div className="space-y-2">
                <ul className="space-y-1 opacity-90">
                  <li><a href="#" className="font-barlow hover:text-chachapoyas-golden transition-colors">¿Qué es Caral?</a></li>
                  <li><a href="#" className="font-barlow hover:text-chachapoyas-golden transition-colors">Sitios arqueológicos</a></li>
                  <li><a href="#" className="font-barlow hover:text-chachapoyas-golden transition-colors">Arquitectura monumental</a></li>
                  <li><a href="#" className="font-barlow hover:text-chachapoyas-golden transition-colors">Música y artesanía</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom footer */}
        <div className="border-t border-chachapoyas-brown-medium pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm opacity-80">
            <p className="font-barlow">
              © 2024 Zona Arqueológica Caral. Todos los derechos reservados.
            </p>
            <p className="font-barlow">
              Promoviendo la civilización más antigua de América
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;