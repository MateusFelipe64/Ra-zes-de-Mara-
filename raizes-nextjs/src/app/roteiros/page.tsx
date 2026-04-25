import type { Metadata } from 'next';
import CommunityCard from '@/components/CommunityCard';
import ContactSection from '@/components/ContactSection';

export const metadata: Metadata = {
  title: 'Roteiros Turísticos — Raízes de Maraú',
};

const roteiros = [
  {
    title: 'Tremembé',
    description:
      'Aventura náutica! Descubra a famosa cachoeira onde é possível tomar banho de lancha. Um roteiro de águas tranquilas e paisagens exuberantes na Baía de Camamu.',
    imageSrc: '/img/roteiros/tremembe/1.jpg',
    imageAlt: 'Tremembé',
    href: '#',
  },
  {
    title: 'Ilha do Tanque',
    description:
      'Oásis de águas calmas! Relaxe nas piscinas naturais desta ilha paradisíaca. Desfrute da culinária local e da alegria das festividades à beira-mar.',
    imageSrc: '/img/roteiros/ilha-do-tanque/1.jpg',
    imageAlt: 'Ilha do Tanque',
    href: '#',
  },
  {
    title: 'Comunidades Rurais',
    description:
      'Cultura e história viva! Mergulhe na herança e nas tradições ancestrais. Conheça o artesanato, a culinária típica e a força das festas quilombolas de Maraú.',
    imageSrc: '/img/roteiros/quilombolas/1.jpg',
    imageAlt: 'Comunidades Rurais',
    href: '#',
  },
];

export default function RoteirosPage() {
  return (
    <>
      {/* ── Intro ── */}
      <section className="bg-warm dark:bg-dark-bg py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-5xl text-primary dark:text-secondary border-b-4 border-secondary pb-3 inline-block mb-8">
            Roteiros Turísticos
          </h2>
          <p className="text-gray-600 dark:text-dark-muted text-sm leading-loose">
            A Península de Maraú, na Costa do Dendê, transcende a definição de destino turístico. Ela se apresenta
            como um santuário ecológico onde a natureza alcança seu esplendor máximo, oferecendo um convite irrecusável
            à aventura e ao despertar dos sentidos.
            <br /><br />
            Nossos roteiros foram desenhados para que cada visitante possa explorar o tesouro mágico de Maraú,
            garantindo uma experiência que equilibra o relaxamento absoluto com a adrenalina da descoberta.
          </p>
        </div>
      </section>

      {/* ── Lista ── */}
      <section className="bg-warm dark:bg-dark-bg py-10 px-6">
        <div className="max-w-5xl mx-auto flex flex-col gap-10">
          {roteiros.map((r, i) => (
            <CommunityCard key={r.title} {...r} reverse={i % 2 !== 0} />
          ))}
        </div>
      </section>

      <ContactSection />
    </>
  );
}
