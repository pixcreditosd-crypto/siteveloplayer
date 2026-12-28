import {
  APK_DOWNLOAD_URL,
  APK_VERSION,
  WHATSAPP_NUMBER_DISPLAY,
  getWhatsAppUrl,
} from '../data/links';

export function Footer() {
  return (
    <footer className="bg-[#030A11] border-t border-[#142A3E] pt-12 pb-20">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <a
            href="#topo"
            className="font-display text-lg font-bold tracking-[-0.03em] text-[#F2F7FC]"
          >
            VELOPLAYER
          </a>
          <p className="mt-1.5 text-xs text-[#9CB0C3]">
            A TV do futuro em streaming 4K HDR e grade interativa ao vivo.
          </p>
        </div>

        <nav
          aria-label="Links do rodapé"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#9CB0C3]"
        >
          <a href="#grade" className="hover:text-[#5CC0F2] transition-colors">
            Grade ao vivo
          </a>
          <a
            href="#tecnologia"
            className="hover:text-[#5CC0F2] transition-colors"
          >
            Tecnologia 4K
          </a>
          <a
            href="#dispositivos"
            className="hover:text-[#5CC0F2] transition-colors"
          >
            Dispositivos
          </a>
          <a
            href="#vantagens"
            className="hover:text-[#5CC0F2] transition-colors"
          >
            Vantagens
          </a>
          <a href="#planos" className="hover:text-[#5CC0F2] transition-colors">
            Planos
          </a>
          <a
            href="#trabalhe-conosco"
            className="hover:text-[#5CC0F2] transition-colors"
          >
            Trabalhe conosco
          </a>
          <a
            href={APK_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#5CC0F2] hover:text-white transition-colors"
          >
            Baixar APK {APK_VERSION}
          </a>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0FC978] hover:text-white transition-colors font-mono tabular-nums"
          >
            WhatsApp {WHATSAPP_NUMBER_DISPLAY}
          </a>
        </nav>

        <p className="text-xs text-[#6C849A] whitespace-nowrap">
          © 2026 VELOPLAYER
        </p>
      </div>
    </footer>
  );
}
