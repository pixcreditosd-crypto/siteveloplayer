import {CheckCircle2, Download, MessageCircle, X} from 'lucide-react';
import {FormEvent, useEffect, useState} from 'react';
import {
  APK_DOWNLOAD_URL,
  APK_VERSION,
  WHATSAPP_NUMBER_DISPLAY,
  getWhatsAppUrl,
} from '../data/links';
import {PlanOption} from './TechAndPlansSection';

interface TrialModalProps {
  isOpen: boolean;
  plan: PlanOption | null;
  billingCycle: 'monthly' | 'annual';
  onClose: () => void;
}

export function TrialModal({
  isOpen,
  plan,
  billingCycle,
  onClose,
}: TrialModalProps) {
  const [name, setName] = useState('');
  const [device, setDevice] = useState('Smart TV / TV Box Android');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    setSubmitted(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !plan) return null;

  const price =
    billingCycle === 'annual' ? plan.annualMonthlyPrice : plan.monthlyPrice;
  const cycleLabel = billingCycle === 'annual' ? 'anual' : 'mensal';
  const formattedPrice = price.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  const whatsappMessage = `Olá! Me chamo ${name.trim() || 'cliente'} e quero solicitar o teste grátis de 6 horas do VELOPLAYER (interesse no plano ${plan.name} - ${formattedPrice}/mês ${cycleLabel}) para ${device}.`;
  const whatsappUrl = getWhatsAppUrl(whatsappMessage);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Informe seu nome para preparar a mensagem de ativação.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#02070D]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trial-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-[#08131E] border border-[#1A354E] rounded-xl p-6 sm:p-7 relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-md flex items-center justify-center text-[#9CB0C3] hover:text-white hover:bg-[#0E2740] transition-colors"
          aria-label="Fechar janela"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-2 text-center">
            <CheckCircle2 className="w-10 h-10 text-[#0FC978] mx-auto mb-3.5" />
            <h3
              id="trial-modal-title"
              className="font-display text-2xl font-bold text-[#F2F7FC]"
            >
              Teste grátis pronto
            </h3>
            <p className="mt-2 text-sm text-[#B5C6D6] leading-relaxed">
              Baixe o app no seu dispositivo e toque abaixo para pedir seu{' '}
              <strong className="text-white">teste grátis de 6 horas</strong>{' '}
              do plano <strong className="text-white">{plan.name}</strong> no
              WhatsApp.
            </p>

            <div className="mt-6 space-y-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-white bg-[#118CD6] hover:bg-[#0D78B8] rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Pedir teste grátis ({WHATSAPP_NUMBER_DISPLAY})
              </a>

              <a
                href={APK_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium text-[#F2F7FC] bg-[#0C1D2E] hover:bg-[#132C44] border border-[#1E3B56] rounded-md transition-colors"
              >
                <Download className="w-4 h-4 text-[#5CC0F2]" />
                Baixar Veloplayer {APK_VERSION} (.apk)
              </a>
            </div>
          </div>
        ) : (
          <>
            <p className="text-xs font-medium text-[#5CC0F2]">
              Teste grátis de 6 horas · Plano {plan.name}{' '}
              <span className="font-mono tabular-nums text-[#C5D4E2]">
                ({formattedPrice}/mês {cycleLabel})
              </span>
            </p>
            <h3
              id="trial-modal-title"
              className="mt-1.5 font-display text-2xl font-bold text-[#F2F7FC]"
            >
              Teste grátis de 6 horas
            </h3>
            <p className="mt-1.5 text-sm text-[#9CB0C3]">
              Informe seu nome e sua tela principal para pedir seu acesso de
              teste pelo WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="trial-name"
                  className="block text-xs font-medium text-[#C5D4E2] mb-1.5"
                >
                  Seu nome
                </label>
                <input
                  id="trial-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex.: Mariana Costa"
                  className="w-full h-11 px-3 text-sm bg-[#0C1A29] border border-[#1A354E] rounded-md text-[#F2F7FC] placeholder:text-[#6C849A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#118CD6]"
                />
              </div>

              <div>
                <label
                  htmlFor="trial-device"
                  className="block text-xs font-medium text-[#C5D4E2] mb-1.5"
                >
                  Dispositivo principal
                </label>
                <select
                  id="trial-device"
                  value={device}
                  onChange={(e) => setDevice(e.target.value)}
                  className="w-full h-11 px-3 text-sm bg-[#0C1A29] border border-[#1A354E] rounded-md text-[#F2F7FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#118CD6]"
                >
                  <option value="Smart TV / TV Box Android">
                    Smart TV / TV Box Android
                  </option>
                  <option value="Smart TV LG / Samsung">
                    Smart TV LG / Samsung
                  </option>
                  <option value="Celular ou Tablet Android">
                    Celular ou Tablet Android
                  </option>
                  <option value="Navegador Web">Navegador Web</option>
                </select>
              </div>

              {error && (
                <p
                  className="text-xs text-[#F5AF14] font-medium"
                  role="alert"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#118CD6] hover:bg-[#0D78B8] rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CC0F2]"
              >
                Continuar para o WhatsApp
              </button>

              <p className="text-center text-xs text-[#9CB0C3]">
                Ou fale direto:{' '}
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono tabular-nums text-[#0FC978] hover:underline"
                >
                  {WHATSAPP_NUMBER_DISPLAY}
                </a>
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
