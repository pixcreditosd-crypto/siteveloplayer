export const APK_DOWNLOAD_URL =
  'https://www.mediafire.com/file/0rbjhzgxygl8r3i/Veloplayer1.0.24.apk/file';

export const APK_VERSION = '1.0.24';

export const WHATSAPP_NUMBER_RAW = '5579996579867';
export const WHATSAPP_NUMBER_DISPLAY = '(79) 99657-9867';

export const TRIAL_LABEL = '6 horas';

export function getWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Olá! Gostaria de solicitar o teste grátis de 6 horas do VELOPLAYER.';
  const text = encodeURIComponent(message?.trim() || defaultMsg);
  return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${text}`;
}
