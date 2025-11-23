// src/components/Services.tsx
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckCircle } from 'lucide-react';

const services = [
  {
    title: "1. Asesoramiento Telefónico Especializado",
    price: "$399.000 COP",
    description: "Servicio de asesoramiento telefónico sobre automóviles para usuarios y profesionales.",
    details: "Descubra nuestro exclusivo servicio de asesoramiento, ideado para ofrecerle soluciones personalizadas y brindarle acceso a la información técnica que necesite.",
    features: [
      "Dudas sobre compra de vehículos de segunda mano.",
      "Verificación del estado administrativo de un vehículo.",
      "Información sobre averías endémicas o comunes.",
      "Segunda opinión experta sobre problemas mecánicos."
    ],
    conditions: [
      "Llamada atendida por nuestro equipo de expertos.",
      "Agendamiento en menos de 24h (horario laboral).",
      "No incluye seguimiento; nuevas dudas requieren nueva reserva.",
      "Sin reembolso en caso de anulación por el cliente.",
      "Servicio anulado tras 3 intentos de llamada sin respuesta.",
    ]
  },
  {
    title: "2. Asesoramiento Presencial y Estudio de Viabilidad para Informes Periciales",
    price: "Desde $890.000 COP",
    description: "Servicio especializado de asesoramiento y elaboración de informes periciales para vehículos.",
    details: "Si necesita realizar una reclamación por daños, vicios ocultos o cualquier otro inconveniente, nuestro equipo de peritos profesionales le brindará el apoyo que necesita.",
    process: [
      {
        step: "1. Reserva Segura:",
        desc: "Realice la reserva de nuestro servicio a través de la web."
      },
      {
        step: "2. Estudio Personalizado:",
        desc: "Acuda a nuestras instalaciones en Bogotá para una inspección detallada. *Recomendamos traer toda la documentación relevante.*"
      },
      {
        step: "3. Elaboración del Informe:",
        desc: "Si el caso es viable, elaboramos el informe pericial para respaldar su reclamación."
      }
    ],
    pricingTable: {
      headers: ["CUANTÍA RECLAMADA", "TARIFA DEL INFORME PERICIAL"],
      rows: [
        ["< $20.000.000 COP", "$3.800.000 COP"],
        ["> $20.000.000 COP", "$6.700.000 COP"],
        ["> $100.000.000 COP", "Consultar"],
      ],
      footer: "*A estos importes se les descontarán los $890.000 COP iniciales ya abonados."
    }
  },
  {
    title: "3. Revisión Técnica Especializada",
    price: "Desde $950.000 COP",
    description: "Evaluación de parámetros clave que garantizan la seguridad y el rendimiento de su vehículo.",
    details: "Nos enfocamos en kilometraje, posibles golpes estructurales y fallos mecánicos o eléctricos.",
    options: [
      {
        title: "Revisión Técnica con Informe Digital",
        desc: "Comprobación exhaustiva con informe detallado, fotos y videos. No incluye explicación verbal."
      },
      {
        title: "Revisión Técnica con Asesoría Personalizada",
        desc: "Además del informe, le proporcionaremos una explicación clara sobre el estado del vehículo y cómo proceder en caso de reclamaciones."
      }
    ],
    pricingTable: {
        headers: ["SERVICIO", "LUNES A VIERNES", "SÁBADOS"],
        rows: [
            ["Revisión con Informe Digital", "$950.000 COP", "$1.700.000 COP"],
            ["Revisión con Asesoría Personalizada", "$1.500.000 COP", "$2.250.000 COP"],
            ["Adicional por potencia > 300cv", "+$800.000 COP", "+$800.000 COP"],
        ]
    }
  }
];

const Services = () => {
  return (
    <div id="servicios" className="bg-gray-50 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Nuestros Servicios</h2>
          <p className="mt-4 text-lg text-gray-600">
            Soluciones expertas para su tranquilidad y seguridad vehicular.
          </p>
        </div>
        <div className="mt-12 space-y-12">
          {services.map((service) => (
            <Card key={service.title} className="overflow-hidden">
              <CardHeader className="bg-gray-100 p-6">
                <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
                <CardDescription className="text-md">{service.price}</CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <p className="font-semibold">{service.description}</p>
                <p>{service.details}</p>
                
                {service.features && (
                  <div>
                    <h4 className="font-semibold text-md mb-2">¿En qué podemos ayudarle?</h4>
                    <ul className="space-y-2">
                      {service.features.map(feature => (
                        <li key={feature} className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {service.conditions && (
                    <div>
                        <h4 className="font-semibold text-md mb-2">Condiciones del servicio:</h4>
                        <ul className="list-disc list-inside text-gray-700 space-y-1">
                            {service.conditions.map(condition => <li key={condition}>{condition}</li>)}
                        </ul>
                    </div>
                )}
                
                {service.process && (
                  <div>
                    <h4 className="font-semibold text-md mb-2">¿Cómo funciona nuestro servicio?</h4>
                    <ol className="list-decimal list-inside space-y-2">
                      {service.process.map(step => (
                        <li key={step.step}>
                          <strong>{step.step}</strong> {step.desc}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {service.options && (
                    <div>
                        <h4 className="font-semibold text-md mb-2">Opciones del Servicio:</h4>
                        <div className="space-y-4">
                        {service.options.map(option => (
                            <div key={option.title}>
                                <p className="font-bold">{option.title}</p>
                                <p className="text-gray-700">{option.desc}</p>
                            </div>
                        ))}
                        </div>
                    </div>
                )}

                {service.pricingTable && (
                  <div className="mt-6">
                    <h4 className="font-semibold text-md mb-2">Estructura de Precios:</h4>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          {service.pricingTable.headers.map(header => <TableHead key={header}>{header}</TableHead>)}
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {service.pricingTable.rows.map((row, rowIndex) => (
                          <TableRow key={rowIndex}>
                            {row.map((cell, cellIndex) => <TableCell key={cellIndex}>{cell}</TableCell>)}
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    {service.pricingTable.footer && <p className="text-sm text-gray-600 mt-2">{service.pricingTable.footer}</p>}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;