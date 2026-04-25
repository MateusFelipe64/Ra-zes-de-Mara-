import Image from 'next/image';
import Link from 'next/link';
import Carousel from '@/components/Carousel';
import ContactSection from '@/components/ContactSection';

const roteiros = [
  {
    id: 'tremembe',
    title: 'Tremembé',
    description: 'Aventura náutica! Descubra a famosa cachoeira onde é possível tomar banho de lancha. Paisagens exuberantes na Baía de Camamu.',
    image: '/img/roteiros/tremembe/1.jpg',
    href: '/roteiros',
  },
  {
    id: 'ilha-do-tanque',
    title: 'Ilha do Tanque',
    description: 'Oásis de águas calmas! Relaxe nas piscinas naturais desta ilha paradisíaca com culinária local.',
    image: '/img/roteiros/ilha-do-tanque/1.jpg',
    href: '/roteiros',
  },
  {
    id: 'quilombolas',
    title: 'Comunidades Rurais',
    description: 'Cultura e história viva! Mergulhe na herança e nas tradições ancestrais quilombolas de Maraú.',
    image: '/img/roteiros/quilombolas/1.jpg',
    href: '/roteiros',
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero Carousel ── */}
      <Carousel />

      {/* ── Intro ── */}
      <section className="py-20 px-6 bg-white dark:bg-dark-bg">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-center lg:text-left">
            <h2 className="font-serif text-4xl lg:text-5xl text-primary dark:text-secondary leading-tight border-b-4 border-orange pb-3 inline-block">
              Conheça as raízes e histórias da Península de Maraú
            </h2>
            <p className="text-secondary dark:text-dark-muted font-medium mt-5 mb-4 text-base">
              Tradição, cultura e acolhimento — viva a experiência quilombola baiana.
            </p>
            <p className="text-gray-600 dark:text-dark-muted text-sm leading-loose">
              Localizada no Baixo Sul da Bahia, a Península de Maraú é um verdadeiro paraíso ecológico.
              Com 40 km de praias intocadas, manguezais preservados, cachoeiras e uma rica herança cultural quilombola,
              a região convida a experiências autênticas. Nossas comunidades locais oferecem um acolhimento genuíno
              através do turismo comunitário, permitindo que você mergulhe na verdadeira essência deste destino único.
            </p>
          </div>
          <div className="flex-1 rounded-2xl overflow-hidden border-4 border-accent shadow-xl max-w-lg w-full">
            <Image
              src="/img/intro.png"
              alt="Paisagem da Península de Maraú"
              width={600}
              height={450}
              className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* ── Como Chegar ── */}
      <section className="py-20 px-6 bg-primary text-white">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-center lg:text-left">
            <h2 className="font-serif text-4xl text-white border-b-4 border-orange pb-3 inline-block mb-6">
              Como Chegar
            </h2>
            <p className="text-white/85 text-sm leading-loose mb-4">
              A Península de Maraú é acessada principalmente pelo Aeroporto de Ilhéus (IOS).
              De lá, segue-se de transporte terrestre por cerca de 2 horas até o Porto de Camamu,
              concluindo com uma travessia de lancha de 30 a 40 minutos até Barra Grande.
            </p>
            <p className="text-white/85 text-sm leading-loose">
              Chegar de carro é uma alternativa, mas a estrada de terra exige veículo adequado
              (preferencialmente 4x4). É comum deixar o carro em Camamu e fazer a travessia de barco.
            </p>
            <div className="mt-8 flex justify-center lg:justify-start gap-6 text-4xl">
              <span title="Avião">✈️</span>
              <span title="Carro">🚗</span>
              <span title="Lancha">🛥️</span>
            </div>
          </div>
          <div className="flex-1 max-w-lg w-full">
            <Image
              src="/img/mapa-marau.png"
              alt="Mapa de acesso à Península de Maraú"
              width={520}
              height={400}
              className="w-full rounded-2xl border-4 border-accent shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* ── Roteiros ── */}
      <section className="py-20 px-6 bg-warm dark:bg-dark-bg">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="font-serif text-4xl text-primary dark:text-secondary border-b-4 border-orange pb-3 inline-block mb-14">
            Roteiros Turísticos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {roteiros.map((r) => (
              <Link
                key={r.id}
                href={r.href}
                className="group bg-white dark:bg-dark-card rounded-2xl overflow-hidden shadow-md hover:-translate-y-2 hover:shadow-xl transition-all duration-300 border-2 border-accent/50 hover:border-secondary text-left"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={r.image}
                    alt={r.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-xl text-primary dark:text-secondary mb-2">{r.title}</h3>
                  <p className="text-gray-500 dark:text-dark-muted text-sm leading-relaxed mb-4">{r.description}</p>
                  <span className="inline-block bg-primary text-white text-xs font-medium px-5 py-2 rounded-lg group-hover:bg-secondary group-hover:text-primary transition-colors">
                    Ver mais
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contato ── */}
      <ContactSection />
    </>
  );
}
