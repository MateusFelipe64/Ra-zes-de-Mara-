import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Tremembé — Raízes de Maraú' };

export default function TrememebePage() {
  return (
    <section className="min-h-screen bg-warm dark:bg-dark-bg py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <Link href="/comunidades" className="inline-flex items-center gap-1 text-sm text-secondary dark:text-dark-muted hover:underline mb-8">
          ← Nossas Comunidades
        </Link>

        <div className="rounded-2xl overflow-hidden shadow-xl mb-10">
          <Image
            src="/img/roteiros/tremembe/1.jpg"
            alt="Tremembé"
            width={900}
            height={450}
            className="w-full object-cover"
          />
        </div>

        <h1 className="font-serif text-4xl lg:text-5xl text-primary dark:text-secondary mb-6">
          Tremembé
        </h1>

        <div className="bg-white dark:bg-dark-card rounded-2xl shadow-md px-8 py-8 text-gray-600 dark:text-dark-muted text-sm leading-loose text-left space-y-4">
          <p>
            Tremembé é uma comunidade marcada pela relação profunda com a natureza e pelas tradições
            preservadas ao longo das gerações. Sua história é construída pela pesca, pelos costumes
            familiares e pelas celebrações que mantêm viva a memória quilombola da região.
          </p>
          <p>
            Localizada às margens da Baía de Camamu, a comunidade é famosa pela cachoeira onde é possível
            tomar banho chegando de lancha — uma experiência única que mistura aventura náutica com
            beleza natural intocada.
          </p>
          <p>
            O artesanato local e a culinária típica são expressões vivas da identidade cultural de
            Tremembé, transmitidas de geração em geração como patrimônio imaterial da Península de Maraú.
          </p>
        </div>
      </div>
    </section>
  );
}
