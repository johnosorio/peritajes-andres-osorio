import { MessageCircle } from "lucide-react";
import { usePartner } from "@/contexts/PartnerContext";
import { useState } from "react";

const PHONE_NUMBER = "573017122015"; // International format without + or spaces
const CLOUD_FUNCTION_URL = "https://mc1s0bipdb.execute-api.us-east-1.amazonaws.com/prod/submit";

export const WhatsAppButton = () => {
  const { partnerLocator } = usePartner();
  const [isHovered, setIsHovered] = useState(false);

  const handleWhatsAppClick = async () => {
    // Track WhatsApp click with anonymous data - same format as Calendly
    const trackingData = {
      name: "WhatsApp Click",
      email: "whatsapp-redirect@tracking.com",
      phone: `+${PHONE_NUMBER}`,
      message: "User clicked on 'WhatsApp' button",
      partner_locator: partnerLocator || ""
    };

    // Log tracking for debugging
    console.log("WhatsApp tracking data:", trackingData);

    // Send tracking data asynchronously (don't block user navigation)
    fetch(CLOUD_FUNCTION_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(trackingData),
    }).then(response => {
      if (response.ok) {
        console.log("WhatsApp click tracked successfully");
      } else {
        console.error("WhatsApp tracking failed with status:", response.status);
      }
    }).catch(error => {
      // Silent fail - don't block user navigation
      console.error("WhatsApp tracking error:", error);
    });

    // Pre-filled message
    const message = encodeURIComponent(
      "Hola! Me gustaría obtener información sobre los servicios de peritaje. ¿Me pueden asesorar?"
    );

    // Open WhatsApp
    const whatsappUrl = `https://wa.me/${PHONE_NUMBER}?text=${message}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* Floating WhatsApp Button */}
      <button
        onClick={handleWhatsAppClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="fixed bottom-6 right-6 z-50 group"
        aria-label="Contactar por WhatsApp"
      >
        {/* Tooltip */}
        <div
          className={`absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg transition-all duration-300 ${
            isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2 pointer-events-none"
          }`}
        >
          ¿Necesitas ayuda? Escríbenos
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 rotate-45 w-2 h-2 bg-gray-900"></div>
        </div>

        {/* Button */}
        <div className="relative">
          {/* Pulse animation */}
          <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-75"></span>

          {/* Main button */}
          <div className="relative bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-full p-4 shadow-2xl transform transition-all duration-300 hover:scale-110 active:scale-95">
            <MessageCircle className="w-7 h-7" strokeWidth={2.5} />
          </div>

          {/* Notification badge (optional - can show unread count) */}
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-lg animate-pulse">
            1
          </span>
        </div>
      </button>

      {/* Mobile-only: Bottom bar alternative (optional) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-green-600 text-white p-3 shadow-lg z-40 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageCircle className="w-5 h-5" />
          <span className="text-sm font-medium">¿Tienes dudas? Chatea con nosotros</span>
        </div>
        <button
          onClick={handleWhatsAppClick}
          className="bg-white text-green-600 px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-green-50 transition-colors"
        >
          Abrir
        </button>
      </div>

      {/* Add padding to body on mobile to prevent content being hidden by the bar */}
      <style>{`
        @media (max-width: 768px) {
          body {
            padding-bottom: 60px;
          }
        }
      `}</style>
    </>
  );
};
