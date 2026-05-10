import * as Haptics from 'expo-haptics';
import { usePreferencesStore } from '@/store/preferencesStore';

/**
 * Dispara haptic feedback somente se a preferência estiver ativada.
 */
export function triggerHaptic(
    style: Haptics.ImpactFeedbackStyle = Haptics.ImpactFeedbackStyle.Light,
) {
    const enabled = usePreferencesStore.getState().haptics;
    if (enabled) {
        void Haptics.impactAsync(style);
    }
}
