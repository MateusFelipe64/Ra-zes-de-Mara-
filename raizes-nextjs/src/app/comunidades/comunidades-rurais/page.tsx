import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Comunidades Rurais — Raízes de Maraú' };

export default function ComunidadesRuraisPage() {
  return (
    <section className="min-h-screen bg-warm dark:bg-dark-bg py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <Link href="/comunidades" className="inline-flex items-center gap-1 text-sm text-secondary dark:text-dark-muted hover:underline mb-8">
          ← Nossas Comunidades
        </Link>

        <div className="rounded-2xl overflow-hidden shadow-xl mb-10">
          <Image
            src="/img/roteiros/quilombolas/1.jpg"
            alt="Comunidades Rurais"
            width={900}
            height={450}
            className="w-full object-cover"
          />
        </div>

        <h1 className="font-serif text-4xl lg:text-5xl text-primary dark:text-secondary mb-6">
          Comunidades Rurais
        </h1>

        <div className="bg-white dark:bg-dark-card rounded-2xl shadow-md px-8 py-8 text-gray-600 dark:text-dark-muted text-sm leading-loose text-left space-y-4">
          <p>
            As comunidades rurais da Península guardam um patrimônio cultural riquíssimo. Entre tradições
            agrícolas, artesanato típico e vivências coletivas, esses territórios preservam a essência
            da resistência quilombola e a força das raízes ancestrais.
          </p>
          <p>
            A agricultura familiar é o pilar econômico dessas comunidades, com cultivos de mandioca, cacau,
            banana e outras culturas típicas do Baixo Sul da Bahia. As técnicas agrícolas passadas de pais
            para filhos carregam sabedoria milenar sobre o manejo sustentável da terra.
          </p>
          <p>
            As festas tradicionais — São João, Festa do Padroeiro e as celebrações de fim de ano — são
            momentos de reunião onde a história é contada, os laços são fortalecidos e a identidade
            quilombola é celebrada com orgulho.
          </p>
        </div>
      </div>
    </section>
  );
}
