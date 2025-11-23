import { Button } from "./ui/button";
import { ContactModal } from "./ContactModal";
import logo from "../assets/preritaje-automotriz-andres-osorio-logo.png";
import { usePartner } from "@/contexts/PartnerContext";

const CLOUD_FUNCTION_URL = "https://mc1s0bipdb.execute-api.us-east-1.amazonaws.com/prod/submit";

const Hero = () => {
  const { partnerLocator } = usePartner();

  const handleCalendlyClick = async () => {
    const trackingData = {
      name: "Calendly Click",
      email: "calendly-redirect@tracking.com",
      message: "User clicked on 'Agendar una llamada'",
      partner_locator: partnerLocator || ""
    };

    fetch(CLOUD_FUNCTION_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(trackingData),
    }).catch(error => console.log("Tracking failed:", error));
  };

  return (
    <div className="bg-white">
      <div className="relative isolate px-6 pt-14 lg:px-8">
        {/* ... (background blur divs remain the same) ... */}
        <div className="mx-auto max-w-7xl py-16 sm:py-24 lg:py-32">
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-2">
            {/* Left Column: Text Content */}
            <div className="text-center lg:text-left flex flex-col justify-center">
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                Peritajes Vehiculares con Andrés Osorio
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Su experto de confianza para la evaluación técnica y legal de
                vehículos. Tome decisiones informadas y seguras con nuestros
                servicios de peritaje profesional.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                <a
                  href="https://calendly.com/YOUR_CALENDLY_LINK"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleCalendlyClick}
                  className="inline-block px-6 py-3 bg-gray-800 text-white font-semibold rounded-lg shadow-md transition-transform transform hover:scale-105"
                >
                  Agendar una llamada
                </a>
                <ContactModal>
                  <Button size="lg" variant="outline">Escribirnos</Button>
                </ContactModal>
              </div>
            </div>

            {/* Right Column: Image */}
            <div className="flex items-center justify-center">
              <img
                className="w-full max-w-md rounded-xl shadow-xl ring-1 ring-gray-400/10"
                src={logo}
                alt="Andrés Osorio Peritajes Logo"
              />
            </div>
          </div>
        </div>
        {/* ... (background blur divs remain the same) ... */}
      </div>
    </div>
  );
};

export default Hero;
