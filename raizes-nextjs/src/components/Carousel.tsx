'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

interface Slide {
  src: string;
  alt: string;
}

const defaultSlides: Slide[] = [
  { src: '/img/hero1.png', alt: 'Vista aérea da Península de Maraú' },
  { src: '/img/hero2.png', alt: 'Praia paradisíaca de Maraú' },
  { src: '/img/hero3.png', alt: 'Cachoeira em Maraú' },
  { src: '/img/hero4.png', alt: 'Trilha ecológica em Maraú' },
  { src: '/img/hero5.png', alt: 'Comunidade local em Maraú' },
];

export default function Carousel({ slides = defaultSlides }: { slides?: Slide[] }) {
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = (index: number) => setCurrent((index + slides.length) % slides.length);

  const startInterval = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => setCurrent(c => (c + 1) % slides.length), 4000);
  };

  useEffect(() => {
    startInterval();
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  return (
    <section
      className="relative w-full h-[90vh] overflow-hidden bg-dark-bg"
      onMouseEnter={() => { if (intervalRef.current) clearInterval(intervalRef.current); }}
      onMouseLeave={startInterval}
    >
      {/* Slides */}
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-1000 ${i === current ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={i === 0}
            className="object-cover"
          />
        </div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30 z-20" />

      {/* Prev / Next */}
      <button
        onClick={() => { goTo(current - 1); startInterval(); }}
        aria-label="Anterior"
        className="absolute left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/20 border border-white/50 text-white text-xl flex items-center justify-center backdrop-blur-sm hover:bg-white/35 transition-all"
      >
        ‹
      </button>
      <button
        onClick={() => { goTo(current + 1); startInterval(); }}
        aria-label="Próxima"
        className="absolute right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/20 border border-white/50 text-white text-xl flex items-center justify-center backdrop-blur-sm hover:bg-white/35 transition-all"
      >
        ›
      </button>

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex gap-2.5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => { goTo(i); startInterval(); }}
            aria-label={`Imagem ${i + 1}`}
            className={`w-2.5 h-2.5 rounded-full border-2 border-white/70 transition-all duration-300 ${i === current ? 'bg-white scale-110' : 'bg-transparent hover:bg-white/50'}`}
          />
        ))}
      </div>
    </section>
  );
}
