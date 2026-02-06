import React from "react";
import { Link } from "react-router-dom";

const PrivacyPolicy: React.FC = () => {
  return (
    <main
      className="w-full bg-white text-[#111]"
      style={{ fontFamily: "Montserrat, sans-serif" }}
    >
      <section className="mx-auto w-full" style={{ maxWidth: 1100 }}>
        {/* Header */}
        <div className="px-6 md:px-10 pt-10 md:pt-14">
          <p className="text-sm tracking-wide uppercase text-[#444]">
            Open Films®
          </p>

          <h1 className="mt-2 text-3xl md:text-5xl font-semibold leading-tight">
            Aviso de Privacidad
          </h1>

          <p className="mt-4 text-base md:text-lg text-[#444] max-w-[820px] leading-relaxed">
            Aviso de Privacidad Integral aplicable a los datos personales recabados
            por Open Films® en la prestación de servicios audiovisuales y fotográficos.
          </p>

          <div className="mt-8 h-[1px] w-full bg-[#E7E7E7]" />
        </div>

        {/* Body */}
        <div className="px-6 md:px-10 py-10 md:py-14">
          <article className="bg-transparent p-0">
            {/* Responsable */}
            <section className="mb-10">
              <h2 className="text-xl md:text-2xl font-semibold">
                Aviso de Privacidad Integral – Open Films®
              </h2>

              <p className="mt-4 text-[#222] leading-relaxed">
                <strong>BLANK MEDIA AGENCY PRODUCCIONES</strong>, con domicilio ubicado
                en Benito Juárez, Quintana Roo, es el responsable del uso y protección
                de sus datos personales, y al respecto le informa lo siguiente:
              </p>
            </section>

            {/* Datos recabados */}
            <section className="mb-10">
              <h2 className="text-xl md:text-2xl font-semibold">
                Datos Personales Recabados
              </h2>

              <p className="mt-4 text-[#222] leading-relaxed">
                Para llevar a cabo las finalidades descritas en el presente aviso,
                utilizaremos los siguientes datos personales:
              </p>

              <ul className="mt-4 list-disc pl-5 space-y-2 text-[#222] leading-relaxed">
                <li>
                  <strong>Datos de identificación:</strong> nombre, firma.
                </li>
                <li>
                  <strong>Datos de contacto:</strong> teléfono, correo electrónico.
                </li>
                <li>
                  <strong>Datos patrimoniales o financieros:</strong> datos necesarios
                  para facturación y pagos.
                </li>
                <li>
                  <strong>Datos biométricos y de imagen:</strong> voz, imagen facial y
                  corporal capturada en fotografía o video durante producciones,
                  castings o eventos.
                </li>
              </ul>
            </section>

            {/* Finalidades */}
            <section className="mb-10">
              <h2 className="text-xl md:text-2xl font-semibold">
                Finalidades del Tratamiento
              </h2>

              <h3 className="mt-4 text-lg font-semibold">Finalidades Primarias</h3>

              <p className="mt-3 text-[#222] leading-relaxed">
                Los datos personales que recabamos de usted los utilizaremos para las
                siguientes finalidades que son necesarias para el servicio que solicita:
              </p>

              <ul className="mt-3 list-disc pl-5 space-y-2 text-[#222] leading-relaxed">
                <li>Gestión, cotización y producción de proyectos audiovisuales y fotográficos.</li>
                <li>Elaboración de contratos de prestación de servicios y cesión de derechos de imagen.</li>
                <li>Coordinación de logística, llamados y entregas de material.</li>
                <li>Facturación y cobranza.</li>
              </ul>

              <h3 className="mt-6 text-lg font-semibold">Finalidades Secundarias</h3>

              <p className="mt-3 text-[#222] leading-relaxed">
                De manera adicional, utilizaremos su información personal para fines de
                mercadotecnia, publicidad y prospección comercial (por ejemplo, envío de reels o portafolio).
              </p>
            </section>

            {/* Transferencias */}
            <section className="mb-10">
              <h2 className="text-xl md:text-2xl font-semibold">
                Transferencias de Datos
              </h2>

              <p className="mt-4 text-[#222] leading-relaxed">
                Le informamos que sus datos (específicamente imagen y voz) pueden ser
                transferidos dentro y fuera del país a plataformas de difusión, medios
                de comunicación o clientes finales, exclusivamente para el cumplimiento
                del contrato de producción y exhibición de la obra audiovisual.
              </p>
            </section>

            {/* ARCO */}
            <section className="mb-10">
              <h2 className="text-xl md:text-2xl font-semibold">
                Derechos ARCO y Revocación del Consentimiento
              </h2>

              <p className="mt-4 text-[#222] leading-relaxed">
                Usted tiene derecho a conocer qué datos personales tenemos de usted,
                para qué los utilizamos y las condiciones del uso que les damos (
                <strong>Acceso</strong>). Asimismo, es su derecho solicitar la corrección
                de su información personal (<strong>Rectificación</strong>); que la
                eliminemos de nuestros registros (<strong>Cancelación</strong>); así como
                oponerse al uso de sus datos (<strong>Oposición</strong>).
              </p>

              <p className="mt-4 text-[#222] leading-relaxed">
                Para ejercer estos derechos, envíe su solicitud al correo:{" "}
                <strong>administracion@blank.com.mx</strong>.
              </p>
            </section>

            {/* Footer */}
            <div className="mt-10 pt-6 border-t border-[#EFEFEF] flex justify-end">
              <Link to="/" className="text-sm underline text-[#111] hover:opacity-80">
                Volver al inicio
              </Link>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
};

export default PrivacyPolicy;
