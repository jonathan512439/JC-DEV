import { Mail, MessageCircle } from "lucide-react";
import { brand } from "../../data/brand";
export function Contact() {
  return (
    <section id="contacto" className="px-6 py-20">
      <div className="mx-auto max-w-7xl rounded-2xl border border-emerald/30 bg-emerald/5 p-8 md:p-12">
        <p className="font-mono text-sm text-emerald">05 / CONTACT</p>
        <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 className="font-heading text-3xl font-bold">
              ¿Construimos algo juntos?
            </h2>
            <p className="mt-3 max-w-xl text-medium-gray">
              Si tienes una idea, un reto técnico o una oportunidad de
              colaboración, puedes escribirme directamente.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${brand.whatsapp.replace(/\D/g, "")}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-emerald px-4 py-2.5 text-sm font-semibold text-graphite"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
            <a
              href={`mailto:${brand.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-graphite-light px-4 py-2.5 text-sm hover:border-emerald"
            >
              <Mail size={16} /> Email
            </a>
          </div>
        </div>
        <div className="mt-8 flex gap-4 text-medium-gray">
          <a
            href={brand.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hover:text-emerald"
          >
            GH
          </a>
          <a
            href={brand.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hover:text-emerald"
          >
            in
          </a>
        </div>
      </div>
    </section>
  );
}
