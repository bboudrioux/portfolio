import { useApp } from '@/context/AppContext';

export function useWarp() {
  const { isWarping, navigateTo, currentPage } = useApp();
  return { isWarping, navigateTo, currentPage };
}
