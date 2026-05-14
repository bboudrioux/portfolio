import { useApp } from '@/context/AppContext';
import { i18n } from '@/data/i18n';

export function useLang() {
  const { lang } = useApp();
  return i18n[lang];
}
