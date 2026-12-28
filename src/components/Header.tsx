import {Download, Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {APK_DOWNLOAD_URL} from '../data/links';

const NAV_LINKS = [
  {href: '#grade', label: 'Grade'},
  {href: '#dispositivos', label: 'Dispositivos'},
  {href: '#vantagens', label: 'Vantagens'},
  {href: '#planos', label: 'Planos'},
  {href: '#trabalhe-conosco', label: 'Trabalhe conosco'},
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#030A11]/94 backdrop-blur-md border-b border-[#142A3E]'
          : 'bg-gradient-to-b from-[#030A11]/90 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line display wordmark */}
        <a
          href="#topo"
          className="font-display text-lg font-bold tracking-[-0.03em] text-[#F2F7FC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#118CD6] rounded-sm"
        >
          VELOPLAYER
        </a>

        {/* Zone 2: 4 clean single-line text nav links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#9CB0C3]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#F2F7FC] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#5CC0F2]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#118CD6] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={APK_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#118CD6] hover:bg-[#0D78B8] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CC0F2]"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Baixar app
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#F2F7FC] hover:bg-[#0C1A29] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#118CD6]"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#142A3E] bg-[#030A11] px-6 py-4">
          <nav className="flex flex-col gap-1" aria-label="Menu mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-sm font-medium text-[#C5D4E2] hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={APK_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-3 w-full inline-flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-white bg-[#118CD6] hover:bg-[#0D78B8] rounded-md transition-colors"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Baixar app
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
