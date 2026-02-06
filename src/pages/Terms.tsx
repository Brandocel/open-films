import React from "react";
import { Link } from "react-router-dom";

const Terms: React.FC = () => {
  return (
    <main
      className="w-full bg-white text-[#111]"
      style={{ fontFamily: "Montserrat, sans-serif" }}
    >
      <section className="mx-auto w-full" style={{ maxWidth: 1100 }}>
        {/* Header */}
        <div className="px-6 md:px-10 pt-10 md:pt-14">
          <p className="text-sm tracking-wide uppercase text-[#444]">Open Films®</p>

          <h1 className="mt-2 text-3xl md:text-5xl font-semibold leading-tight">
            Términos y Condiciones
          </h1>

          <p className="mt-4 text-base md:text-lg text-[#444] max-w-[820px] leading-relaxed">
            Estos Términos y Condiciones regulan el alcance del servicio, el uso del
            material entregable y las responsabilidades entre Open Films® y el CLIENTE.
          </p>

          <div className="mt-8 h-[1px] w-full bg-[#E7E7E7]" />
        </div>

        {/* Body */}
        <div className="px-6 md:px-10 py-10 md:py-14">
          <article className="space-y-10 text-[#222] leading-relaxed">
            {/* A */}
            <section>
              <h2 className="text-xl md:text-2xl font-semibold">
                A. Propiedad Intelectual y Derechos de Uso
              </h2>

              <div className="mt-4 space-y-4">
                <p>
                  <strong>Titularidad:</strong> Todo el material en bruto (raw footage),
                  guiones, storyboards y conceptos creativos desarrollados por Open Films®
                  son propiedad exclusiva de la productora hasta el pago total de los servicios.
                </p>

                <p>
                  <strong>Licencia de Uso:</strong> Al finalizar el proyecto, Open Films®
                  otorga al CLIENTE una licencia de uso (especificar: exclusiva/no exclusiva,
                  territorio, tiempo) sobre el producto final. El CLIENTE no podrá reeditar ni
                  alterar la obra final sin consentimiento previo por escrito.
                </p>

                <p>
                  <strong>Derechos de Terceros:</strong> El CLIENTE garantiza que posee los
                  derechos o autorizaciones necesarios sobre los lugares, objetos o personas
                  que solicite filmar, liberando a Open Films® de cualquier reclamación por
                  derechos de imagen.
                </p>
              </div>
            </section>

            {/* B */}
            <section>
              <h2 className="text-xl md:text-2xl font-semibold">
                B. Alcance del Servicio y Cambios Creativos
              </h2>

              <div className="mt-4 space-y-4">
                <p>
                  <strong>Curación y Narrativa:</strong> Los servicios de curación audiovisual
                  se basan en el criterio artístico y profesional de Open Films®.
                </p>

                <p>
                  <strong>Rondas de Revisión:</strong> Se establecen 2 rondas de cambios o
                  revisiones incluidas en el presupuesto. Cualquier modificación adicional fuera
                  del guion aprobado o que requiera nuevas jornadas de grabación se cotizará por
                  separado.
                </p>

                <p className="text-[#444] text-sm">
                  Nota: El número de revisiones puede variar de acuerdo con lo establecido en el
                  proceso de contratación.
                </p>
              </div>
            </section>

            {/* C */}
            <section>
              <h2 className="text-xl md:text-2xl font-semibold">
                C. Limitación de Responsabilidad
              </h2>

              <p className="mt-4">
                Open Films® no será responsable por retrasos causados por condiciones climáticas
                adversas, fallos en equipos ajenos a la productora o falta de disponibilidad del
                talento provisto por el CLIENTE (fuerza mayor).
              </p>
            </section>

            {/* Footer */}
            <div className="pt-6 border-t border-[#EFEFEF] flex justify-end">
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

export default Terms;
