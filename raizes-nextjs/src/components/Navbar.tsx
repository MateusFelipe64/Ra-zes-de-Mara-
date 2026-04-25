'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useTheme } from '@/context/ThemeContext';

const links = [
  { href: '/', label: 'Início' },
  { href: '/roteiros', label: 'Roteiros Turísticos' },
  { href: '/comunidades', label: 'Nossas Comunidades' },
  { href: 'https://photos.app.goo.gl/x9F7AU8QUg6LP2t39', label: 'Galeria', external: true },
  { href: '#contato', label: 'Contato' },
  { href: 'https://www.marau.ba.gov.br/', label: 'Saiba Mais', external: true },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <Image
            src="/img/logo-raizes.png"
            alt="Logo Raízes de Maraú"
            width={56}
            height={56}
            className="animate-float"
          />
          <span className="font-serif text-2xl font-semibold text-white hidden sm:block leading-tight">
            Raízes de Maraú
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {links.map(({ href, label, external }) => {
            const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className={`relative text-sm font-medium text-white/90 hover:text-secondary transition-colors duration-200 pb-0.5
                  after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-secondary after:transition-all after:duration-300
                  ${isActive ? 'text-secondary after:w-full' : 'after:w-0 hover:after:w-full'}`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Dark mode toggle */}
          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            className="border border-white/30 rounded-full px-3 py-1 text-white hover:bg-white/15 transition-all duration-200 text-base leading-none"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Abrir menu"
            className="lg:hidden flex flex-col gap-1.5 p-1"
          >
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="lg:hidden bg-primary border-t border-white/10 px-6 py-4 flex flex-col gap-1">
          {links.map(({ href, label, external }) => (
            <Link
              key={href}
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              onClick={() => setMenuOpen(false)}
              className="py-2.5 text-white/90 hover:text-secondary border-b border-white/10 text-sm font-medium transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
