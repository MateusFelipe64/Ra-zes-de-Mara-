import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Carousel from '@/components/Carousel';

export const metadata: Metadata = {
  title: 'Caubí — Raízes de Maraú',
};

const caubiSlides = [
  { src: '/img/caubi/campo.png',       alt: 'Campo de Caubí' },
  { src: '/img/caubi/praca.png',       alt: 'Praça de Caubí' },
  { src: '/img/caubi/casa.png',        alt: 'Casa tradicional de Caubí' },
  { src: '/img/caubi/placa.png',       alt: 'Placa de boas-vindas' },
];

const sections = [
  {
    id: 'formacao',
    title: 'Formação e Expansão',
    paragraphs: [
      `A saga de Caubí é inseparável do asfalto que o criou: a BR-030. Foi ali, na década de 1960, que os
       trabalhadores da rodovia fincaram suas raízes, iniciando um acampamento que se estenderia pela beira
       da estrada por longos 20 anos. O que começou como uma parada temporária se transformou em lar. Com o
       tempo e o aumento natural das famílias, o povoado precisou de mais espaço, adentrando a Fazenda Santa
       Rita e desbravando áreas de mata nativa.`,
    ],
  },
  {
    id: 'desenvolvimento',
    title: 'Desenvolvimento Urbano e Econômico',
    paragraphs: [
      `Na década de 1980, o crescimento chamou a atenção do proprietário da Fazenda, Marco Aurélio, que
       buscou a remoção judicial das famílias. A comunidade resistiu com firmeza, contando com o apoio da
       Prefeitura de Maraú e de um advogado municipal. O desenvolvimento urbano, com a chegada da escola
       e da energia elétrica, marcou a consolidação do povoado.`,
      `A economia esteve ligada ao trabalho agrícola, pesqueiro e à caça. As famílias sobreviviam da
       agricultura familiar — roças de mandioca, milho, cacau e hortaliças — complementada pela pesca no
       rio e a criação de pequenos animais.`,
    ],
  },
  {
    id: 'piracanga',
    title: 'A Chegada de Piracanga',
    paragraphs: [
      `A paisagem de Caubí se transformou com a chegada de Piracanga, um centro turístico e ecológico que
       ressuscitou uma fazenda de coco abandonada. Muitos moradores encontraram trabalho em Piracanga, da
       marcenaria e jardinagem à hotelaria e serviços gerais. Esse influxo de renda fortaleceu o comércio
       local e melhorou a qualidade de vida das famílias.`,
    ],
    image: '/img/caubi/piracanga.png',
    imageAlt: 'Centro Ecológico Piracanga',
  },
  {
    id: 'cultura',
    title: 'Cultura e Tradições',
    paragraphs: [
      `Um dos costumes mais marcantes era o ritual de reunião das mulheres no Rio do Caubí. Enquanto
       lavavam as roupas, elas trocavam histórias, segredos e conselhos — um poderoso cimento social que
       fortalecia os laços de vizinhança.`,
      `A união se reflete nas festas tradicionais como o São João, o Natal e o Ano Novo — momentos onde
       a história é revivida e a esperança se renova a cada abraço.`,
    ],
  },
  {
    id: 'turismo',
    title: 'Potencial Turístico',
    paragraphs: [
      `A forte identidade local, os pedaços de patrimônio histórico construídos com luta e as belezas
       naturais são um convite para o visitante. Trilhas guiadas, visitas às áreas de cultivo familiar
       e o resgate das tradições do Rio do Caubí podem se tornar experiências únicas para quem busca
       autenticidade.`,
    ],
  },
  {
    id: 'conclusao',
    title: 'Conclusão',
    paragraphs: [
      `A história de Caubí é um poderoso testemunho de resistência, organização e amor à terra. Desde a
       ocupação pelos pioneiros da BR-030 até a consolidação como um povoado estruturado, a comunidade
       navegou por desafios e colheu grandes conquistas. Caubí continua a se fortalecer como uma
       comunidade unida e resiliente.`,
    ],
  },
];

export default function CaubiPage() {
  return (
    <>
      {/* ── Hero Carousel ── */}
      <Carousel slides={caubiSlides} />

      {/* ── Intro ── */}
      <section className="py-16 px-6 text-center bg-warm dark:bg-dark-bg">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/comunidades"
            className="inline-flex items-center gap-1 text-sm text-secondary dark:text-dark-muted hover:underline mb-6"
          >
            ← Nossas Comunidades
          </Link>
          <h1 className="font-serif text-4xl lg:text-5xl text-primary dark:text-secondary mb-4">
            História e Desenvolvimento do Povoado de Caubí
          </h1>
          <p className="text-gray-600 dark:text-dark-muted text-sm leading-loose">
            Um povoado marcado pela <strong>resistência, união e profunda tradição quilombola</strong>,
            que preserva sua identidade e suas raízes no coração da Península de Maraú.
          </p>
        </div>
      </section>

      {/* ── Sections ── */}
      <main className="max-w-4xl mx-auto px-6 pb-20 space-y-16 bg-warm dark:bg-dark-bg">
        {sections.map((s) => (
          <section key={s.id}>
            <h2 className="font-serif text-3xl text-primary dark:text-secondary border-b-2 border-secondary pb-2 inline-block mb-6 text-center block">
              {s.title}
            </h2>

            <div className="space-y-4">
              {s.paragraphs.map((p, i) => (
                <div
                  key={i}
                  className="bg-white dark:bg-dark-card rounded-xl shadow-sm px-6 py-5 text-gray-600 dark:text-dark-muted text-sm leading-loose text-center"
                >
                  {p}
                </div>
              ))}
            </div>

            {s.image && (
              <div className="mt-8 flex justify-center">
                <Image
                  src={s.image}
                  alt={s.imageAlt ?? ''}
                  width={700}
                  height={400}
                  className="rounded-2xl shadow-lg w-full max-w-2xl object-cover hover:scale-[1.01] transition-transform duration-500"
                />
              </div>
            )}
          </section>
        ))}
      </main>
    </>
  );
}
