import './App.css';  // Si existe, o quítalo si no
import logo from "./files/logo_115x115.png"
import llave from "./files/clave.png"
import coche from "./files/coche.png"
import puerta from "./files/puerta.png"

const CampeCellLanding = () => {
  return (
    <div className="min-h-screen bg-[#0E1414] text-white font-montserrat">
      {/* Header */}
      <header className="bg-[#FFCB04] text-white py-4 px-6 fixed w-full top-0 z-50 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center">
            
            <div className="w-14 h-14 rounded-xl bg-[#0E1414] flex items-center justify-center mr-3">
               <img src={logo} className="p-1" alt="logo"/>
            </div>
            <h1 className="text-xl font-extrabold text-[#0E1414]">Cerrajeria Manu</h1>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-[#0E1414] to-[#1a2525]">
        <div className="container mx-auto text-center max-w-4xl">
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-[#FFCB04]">
            Cerrajeria a domicilio
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Soluciones rapidas y seguras las 24 horas
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            {/* <button className="bg-[#FFCB04] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#a88a45] transition-colors">
              <a href="https://wa.me/5491162390538" target="_blank" className="text-[#0E1414]">Contactar Ahora</a>
            </button> */}
            <button className="border-2 border-[#FFCB04] text-[#FFCB04] px-8 py-3 rounded-lg font-semibold hover:bg-[#FFCB04] hover:text-white transition-colors">
              <a href="https://wa.me/5491162390538" target="_blank" rel="noreferrer">Contactar Ahora</a> 
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-20 px-6 bg-[#0E1414]">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-16 text-[#FFCB04]">Nuestros Servicios</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-[#1a2525] text-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow border border-[#FFCB04]/20">
              <div className="w-16 h-16 bg-[#FFCB04] rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-2xl"><img src={puerta} className="w-10" alt="icono-puerta"/></span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-center">Aperturas de Casas</h3>
              <p className="text-gray-300 text-center">
                 Atendemos urgencias las 24 horas, garantizando tu tranquilidad y acceso inmediato
              </p>
            </div>

            {/* Service 2 */}
            <div className="bg-[#1a2525] text-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow border border-[#FFCB04]/20">
              <div className="w-16 h-16 bg-[#FFCB04] rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-2xl"><img src={llave} className="w-10" alt="icono-llave"/></span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-center">Instalaciones de cerraduras electricas</h3>
              <p className="text-gray-300 text-center">
                Modernizamos tu seguridad con cerraduras eléctricas de última generación con Instalación profesional
              </p>
            </div>

            {/* Service 3 */}
            <div className="bg-[#1a2525] text-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow border border-[#FFCB04]/20">
              <div className="w-16 h-16 bg-[#FFCB04] rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-2xl"><img src={coche} className="w-12" alt="icono-coche"/></span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-center">Aperturas de Automoviles</h3>
              <p className="text-gray-300 text-center">
                Realizamos aperturas de vehículos de manera ágil y sin dañar tu auto, con asistencia inmediata 
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section
      <section id="testimonios" className="py-20 px-6 bg-[#1a2525]">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-16 text-[#FFCB04]">Testimonios de Clientes</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-[#0E1414] p-6 rounded-lg border border-[#FFCB04]/20">
              <p className="text-gray-300 mb-4">"Excelente servicio, mi celular quedó como nuevo. Muy profesionales! Olvidate, esto es asi."</p>
              <p className="text-[#FFCB04] font-semibold">- El primo</p>
            </div>
            <div className="bg-[#0E1414] p-6 rounded-lg border border-[#FFCB04]/20">
              <p className="text-gray-300 mb-4">"Rápido y eficiente. Solucionaron el problema de mi laptop en menos de 24 horas."</p>
              <p className="text-[#FFCB04] font-semibold">- Jowi Dowi</p>
            </div>
            <div className="bg-[#0E1414] p-6 rounded-lg border border-[#FFCB04]/20">
              <p className="text-gray-300 mb-4">"Calidad premium y precios justos. Definitivamente recomiendo Cerrajeria Manu."</p>
              <p className="text-[#FFCB04] font-semibold">- Fausto</p>
            </div>
          </div>
        </div>
      </section> */}

      {/* Contact Section */}
      <section id="contacto" className="py-20 px-6 bg-[#0E1414]">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-16 text-[#FFCB04]">Contáctanos</h2>
          <div className="grid md:grid-cols-1 gap-12 items-center">
            <div className="place-items-center">
              <h3 className="text-xl font-semibold mb-4 text-[#FFCB04]">Información de Contacto</h3>
              <div className="space-y-4">
                <p className="text-gray-300"><span className="font-semibold text-[#FFCB04]">Teléfono:</span> +54 11 6239 0538</p>
                <p className="text-gray-300"><span className="font-semibold text-[#FFCB04]">Email:</span>cerrajeromanu21@gmail.com</p>
                {/* <p className="text-gray-300"><span className="font-semibold text-[#FFCB04]">Dirección:</span></p> */}
                <p className="text-gray-300"><span className="font-semibold text-[#FFCB04]">Horario:</span> 24hs</p>
              </div>
            </div>
            {/* <div>
              <h3 className="text-xl font-semibold mb-4 text-[#FFCB04]">Envíanos un Mensaje</h3>
              <form className="space-y-4">
                <input type="text" placeholder="Nombre completo" className="w-full px-4 py-3 bg-[#1a2525] border border-[#FFCB04]/30 rounded-lg text-white placeholder-gray-400 focus:border-[#FFCB04] focus:outline-none" />
                <input type="email" placeholder="Correo electrónico" className="w-full px-4 py-3 bg-[#1a2525] border border-[#FFCB04]/30 rounded-lg text-white placeholder-gray-400 focus:border-[#FFCB04] focus:outline-none" />
                <input type="tel" placeholder="Teléfono" className="w-full px-4 py-3 bg-[#1a2525] border border-[#FFCB04]/30 rounded-lg text-white placeholder-gray-400 focus:border-[#FFCB04] focus:outline-none" />
                <textarea placeholder="Mensaje" rows={4} className="w-full px-4 py-3 bg-[#1a2525] border border-[#FFCB04]/30 rounded-lg text-white placeholder-gray-400 focus:border-[#FFCB04] focus:outline-none"></textarea>
                <button type="submit" className="bg-[#FFCB04] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#a88a45] transition-colors w-full">
                  Enviar Mensaje
                </button>
              </form>
            </div> */}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a2525] py-8 px-6 border-t border-[#FFCB04]/20">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <div className="w-12 h-12 rounded-xl bg-[#0E1414] flex items-center justify-center mr-3">
               <img src={logo} className="p-1" alt="logo-manucerrajeria"/>
              </div>
              <h3 className="text-lg font-extrabold text-[#FFCB04]">Cerrajeria Manu</h3>
            </div>
            <div className="flex space-x-6">
              <a href="https://www.facebook.com/share/18VeExgpMN/" target="_blank" rel="noreferrer" className="text-gray-300 hover:text-[#FFCB04] transition-colors">Facebook</a>
              <a href="https://www.instagram.com/cerrajeromanu" target="_blank" rel="noreferrer" className="text-gray-300 hover:text-[#FFCB04] transition-colors">Instagram</a>
              <a href="https://wa.me/5491162390538" target="_blank" rel="noreferrer" className="text-gray-300 hover:text-[#FFCB04] transition-colors">WhatsApp</a>
            </div>
          </div>
          <div className="border-t border-[#FFCB04]/20 mt-6 pt-6 text-center">
            <p className="text-gray-400 text-sm">© 2026 Cerrajeria Manu. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

function App() {
  return <CampeCellLanding />;
}

export default App;