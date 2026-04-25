import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Ilha do Tanque — Raízes de Maraú' };

export default function IlhaDoTanquePage() {
  return (
    <section className="min-h-screen bg-warm dark:bg-dark-bg py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <Link href="/comunidades" className="inline-flex items-center gap-1 text-sm text-secondary dark:text-dark-muted hover:underline mb-8">
          ← Nossas Comunidades
        </Link>

        <div className="rounded-2xl overflow-hidden shadow-xl mb-10">
          <Image
            src="/img/roteiros/ilha-do-tanque/1.jpg"
            alt="Ilha do Tanque"
            width={900}
            height={450}
            className="w-full object-cover"
          />
        </div>

        <h1 className="font-serif text-4xl lg:text-5xl text-primary dark:text-secondary mb-6">
          Ilha do Tanque
        </h1>

        <div className="bg-white dark:bg-dark-card rounded-2xl shadow-md px-8 py-8 text-gray-600 dark:text-dark-muted text-sm leading-loose text-left space-y-4">
          <p>
            A Ilha do Tanque é uma das comunidades mais antigas da Península de Maraú. Sua cultura é marcada
            pela pesca artesanal, pela culinária típica e pela fé, expressa em festas e rituais transmitidos
            ao longo das gerações.
          </p>
          <p>
            Cercada por águas calmas e piscinas naturais, a Ilha oferece uma experiência de relaxamento
            incomparável. As festividades à beira-mar reúnem moradores e visitantes em celebrações que
            misturam tradição, música e gastronomia local.
          </p>
          <p>
            A comunidade mantém vivas suas raízes quilombolas por meio da transmissão oral de histórias,
            do artesanato feito à mão e da culinária que usa ingredientes cultivados e pescados
            localmente.
          </p>
        </div>
      </div>
    </section>
  );
}
