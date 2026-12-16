import { ArrowUp } from 'lucide-react';
import { BUSINESS_INFO } from '../data/menuData';

interface FooterProps {
  onGoHome: () => void;
}

export function Footer({ onGoHome }: FooterProps) {
  return (
    <footer className="bg-[#161311] text-stone-300 border-t border-[#2E2722]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm">
        <div>
          <p className="font-display font-bold text-white">{BUSINESS_INFO.officialBrandTitle}</p>
          <p className="text-xs text-stone-400 mt-0.5">
            {BUSINESS_INFO.address} · {BUSINESS_INFO.city} · WhatsApp {BUSINESS_INFO.whatsappDisplay}
          </p>
        </div>

        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FAF6F0] hover:text-[#FFB020] px-3 py-2 rounded-lg bg-[#241E1A] hover:bg-[#312924] border border-[#3E342D] transition-colors cursor-pointer whitespace-nowrap"
        >
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Volver al inicio</span>
        </button>
      </div>
    </footer>
  );
}
