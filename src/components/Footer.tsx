// src/components/Footer.tsx
import logo from "../assets/preritaje-automotriz-andres-osorio-logo.png";

export const Footer = () => {
  return (
    <footer className="bg-white text-gray-900"> {/* Main footer text color set to dark gray/black */}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Company Info */}
          <div className="flex flex-col items-center md:items-start">
            <img src={logo} alt="Andrés Osorio Logo" className="h-20" />
            <p className="mt-4 text-sm text-gray-700"> {/* Adjusted to a darker gray */}
              Expertos en peritajes y diagnósticos vehiculares.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="text-sm font-semibold tracking-wider uppercase text-gray-900"> {/* Ensuring heading is dark */}
                Servicios
              </h3>
              <ul className="mt-4 space-y-4">
                <li>
                  <a href="#servicios" className="text-base text-gray-700 hover:text-black"> {/* Adjusted link color */}
                    Asesoría Telefónica
                  </a>
                </li>
                <li>
                  <a href="#servicios" className="text-base text-gray-700 hover:text-black"> {/* Adjusted link color */}
                    Informes Periciales
                  </a>
                </li>
                <li>
                  <a href="#servicios" className="text-base text-gray-700 hover:text-black"> {/* Adjusted link color */}
                    Revisión Técnica
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold tracking-wider uppercase text-gray-900"> {/* Ensuring heading is dark */}
                Legal
              </h3>
              <ul className="mt-4 space-y-4">
                <li>
                  <a href="/#/privacy-policy" className="text-base text-gray-700 hover:text-black"> {/* Adjusted link color */}
                    Política de Privacidad
                  </a>
                </li>
                <li>
                  <a href="/#/terms-conditions" className="text-base text-gray-700 hover:text-black"> {/* Adjusted link color */}
                    Términos y Condiciones
                  </a>
                </li>
              </ul>
            </div>
            {/* Contact can be added here if needed */}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-gray-200 pt-8 flex flex-col sm:flex-row-reverse justify-between items-center"> {/* Adjusted border color */}
          <p className="text-base text-gray-700 mt-4 sm:mt-0"> {/* Adjusted copyright text color */}
            &copy; {new Date().getFullYear()} Andrés Osorio. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};