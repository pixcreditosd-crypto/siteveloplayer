import {CheckCircle2, MessageCircle} from 'lucide-react';
import {FormEvent, useState} from 'react';
import {WHATSAPP_NUMBER_DISPLAY, getWhatsAppUrl} from '../data/links';

const OPPORTUNITIES = [
  {
    index: '01',
    title: 'Painel próprio para revendedores',
    description:
      'Gerencie clientes ativos, renovações, cotas e aparelhos vinculados em tempo real com total autonomia.',
  },
  {
    index: '02',
    title: 'Renda recorrente em um produto que vende fácil',
    description:
      'Ofereça +40 mil conteúdos em 4K com teste grátis de 6 horas e receba todo mês a cada assinatura ativa.',
  },
  {
    index: '03',
    title: 'Suporte direto e treinamento para começar rápido',
    description:
      'Conte com acompanhamento pelo WhatsApp desde a primeira instalação até o atendimento dos seus clientes.',
  },
];

const ROLES = [
  'Revendedor independente',
  'Abrir filial / equipe regional',
  'Afiliado e divulgação digital',
  'Atendimento e suporte técnico',
];

export function WorkWithUsSection() {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [role, setRole] = useState(ROLES[0]);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const whatsappMsg = `Olá! Me chamo ${name.trim() || 'interessado'}, sou de ${city.trim() || 'minha cidade'} e quero atuar como "${role}" no VELOPLAYER.`;
  const whatsappUrl = getWhatsAppUrl(whatsappMsg);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Informe seu nome completo para continuar.');
      return;
    }
    if (city.trim().length < 2) {
      setError('Informe sua cidade e estado.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section
      id="trabalhe-conosco"
      className="py-20 lg:py-24 bg-[#050E17] velo-grid-bg velo-ambient-radial border-t border-[#142A3E] scroll-mt-16"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left editorial proposition */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#5CC0F2] mb-2">
              Expansão e parcerias
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F2F7FC] leading-[1.1]">
              Trabalhe conosco e cresça com o VELOPLAYER
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#9CB0C3] leading-relaxed max-w-xl">
              Buscamos revendedores, afiliados e representantes em todo o Brasil
              para levar a TV do futuro para mais telas com suporte direto e
              retorno recorrente.
            </p>

            <div className="mt-10 border-t border-[#163047] divide-y divide-[#142A3E]">
              {OPPORTUNITIES.map((item) => (
                <div
                  key={item.index}
                  className="py-6 flex items-start gap-5"
                >
                  <span className="font-mono text-sm font-medium tabular-nums text-[#5CC0F2] shrink-0 pt-0.5">
                    {item.index}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#F2F7FC]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#B5C6D6] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right application card */}
          <div className="lg:col-span-5 velo-frame rounded-xl p-7 lg:p-8">
            {submitted ? (
              <div className="py-4 text-center">
                <CheckCircle2 className="w-10 h-10 text-[#0FC978] mx-auto mb-3.5" />
                <h3 className="font-display text-2xl font-bold text-[#F2F7FC]">
                  Cadastro pronto
                </h3>
                <p className="mt-2 text-sm text-[#B5C6D6] leading-relaxed">
                  Toque abaixo para enviar sua apresentação como{' '}
                  <strong className="text-white">{role}</strong> diretamente no
                  nosso WhatsApp e conhecer as condições de parceria.
                </p>

                <div className="mt-6 space-y-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 text-sm font-semibold text-white bg-[#118CD6] hover:bg-[#0D78B8] rounded-md transition-all velo-cta-glow"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Enviar no WhatsApp ({WHATSAPP_NUMBER_DISPLAY})
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="w-full py-2 text-xs font-medium text-[#9CB0C3] hover:text-[#5CC0F2] transition-colors"
                  >
                    Alterar meus dados
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className="text-xs font-medium text-[#0FC978]">
                  Inscrição rápida
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-[#F2F7FC]">
                  Quero ser parceiro
                </h3>
                <p className="mt-1.5 text-sm text-[#9CB0C3]">
                  Preencha abaixo e fale direto com a coordenação de expansão
                  pelo WhatsApp.
                </p>

                <form
                  onSubmit={handleSubmit}
                  className="mt-6 space-y-4"
                  noValidate
                >
                  <div>
                    <label
                      htmlFor="work-name"
                      className="block text-xs font-medium text-[#C5D4E2] mb-1.5"
                    >
                      Nome completo
                    </label>
                    <input
                      id="work-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex.: Lucas Ferreira"
                      className="w-full h-11 px-3 text-sm bg-[#0C1A29] border border-[#1A354E] rounded-md text-[#F2F7FC] placeholder:text-[#6C849A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#118CD6]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="work-city"
                      className="block text-xs font-medium text-[#C5D4E2] mb-1.5"
                    >
                      Cidade e estado
                    </label>
                    <input
                      id="work-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Ex.: Feira de Santana - BA"
                      className="w-full h-11 px-3 text-sm bg-[#0C1A29] border border-[#1A354E] rounded-md text-[#F2F7FC] placeholder:text-[#6C849A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#118CD6]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="work-role"
                      className="block text-xs font-medium text-[#C5D4E2] mb-1.5"
                    >
                      Como deseja atuar?
                    </label>
                    <select
                      id="work-role"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full h-11 px-3 text-sm bg-[#0C1A29] border border-[#1A354E] rounded-md text-[#F2F7FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#118CD6]"
                    >
                      {ROLES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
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
                    className="w-full py-3.5 px-5 text-sm font-semibold text-white bg-[#118CD6] hover:bg-[#0D78B8] rounded-md transition-all velo-cta-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CC0F2]"
                  >
                    Enviar candidatura no WhatsApp
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
