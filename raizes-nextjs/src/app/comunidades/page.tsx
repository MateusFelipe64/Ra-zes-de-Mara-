import type { Metadata } from 'next';
import CommunityCard from '@/components/CommunityCard';
import ContactSection from '@/components/ContactSection';

export const metadata: Metadata = {
  title: 'Nossas Comunidades — Raízes de Maraú',
};

const comunidades = [
  {
    title: 'Caubi',
    description:
      'Caubi preserva com orgulho suas raízes. Artesanato, pesca artesanal e festividades culturais são os pilares que mantêm a união e a identidade dessa comunidade tradicional.',
    imageSrc: '/img/comunidades/1.png',
    imageAlt: 'Caubi',
    href: '/comunidades/caubi',
  },
  {
    title: 'Tremembé',
    description:
      'Tremembé é marcada pela relação profunda com a natureza e pelas tradições preservadas ao longo das gerações. Sua história é construída pela pesca, pelos costumes familiares e pelas celebrações que mantêm viva a memória quilombola.',
    imageSrc: '/img/roteiros/tremembe/1.jpg',
    imageAlt: 'Tremembé',
    href: '/comunidades/tremembe',
  },
  {
    title: 'Ilha do Tanque',
    description:
      'Uma das comunidades mais antigas da Península de Maraú. Sua cultura é marcada pela pesca artesanal, pela culinária típica e pela fé, expressa em festas e rituais transmitidos ao longo das gerações.',
    imageSrc: '/img/roteiros/ilha-do-tanque/1.jpg',
    imageAlt: 'Ilha do Tanque',
    href: '/comunidades/ilha-do-tanque',
  },
  {
    title: 'Comunidades Rurais',
    description:
      'As comunidades rurais guardam um patrimônio cultural riquíssimo. Entre tradições agrícolas, artesanato típico e vivências coletivas, esses territórios preservam a essência da resistência quilombola e a força das raízes ancestrais.',
    imageSrc: '/img/roteiros/quilombolas/1.jpg',
    imageAlt: 'Comunidades Rurais',
    href: '/comunidades/comunidades-rurais',
  },
];

export default function ComunidadesPage() {
  return (
    <>
      {/* ── Intro ── */}
      <section className="bg-warm dark:bg-dark-bg py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-5xl text-primary dark:text-secondary border-b-4 border-secondary pb-3 inline-block mb-8">
            Nossas Comunidades
          </h2>
          <p className="text-gray-600 dark:text-dark-muted text-sm leading-loose">
            Conheça as comunidades quilombolas da Península de Maraú — territórios de história viva, cultura e
            resistência que atravessam gerações. Esses espaços guardam memórias ancestrais, modos de vida tradicionais
            e saberes transmitidos de pais para filhos, revelando a força de um povo que preserva sua identidade mesmo
            diante do tempo e das mudanças.
            <br /><br />
            Cada comunidade mantém tradições únicas, expressas na culinária, nas festas, na pesca, no artesanato
            e nas formas de convivência que marcam o cotidiano local.
          </p>
        </div>
      </section>

      {/* ── Lista ── */}
      <section className="bg-warm dark:bg-dark-bg py-10 px-6">
        <div className="max-w-5xl mx-auto flex flex-col gap-10">
          {comunidades.map((c, i) => (
            <CommunityCard key={c.title} {...c} reverse={i % 2 !== 0} />
          ))}
        </div>
      </section>

      <ContactSection />
    </>
  );
}
