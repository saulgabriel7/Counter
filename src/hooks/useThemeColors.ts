import { Colors } from '@/constants/tokens';
import { usePreferencesStore } from '@/store/preferencesStore';

export function useThemeColors() {
  const theme = usePreferencesStore((s) => s.theme);
  return Colors[theme];
}
