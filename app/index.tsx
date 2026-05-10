import { View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Settings } from 'lucide-react-native';
import { ImpactFeedbackStyle } from 'expo-haptics';
import { CounterDisplay } from '@/components/CounterDisplay';
import { CounterControls } from '@/components/CounterControls';
import { ResetButton } from '@/components/ResetButton';
import { useThemeColors } from '@/hooks/useThemeColors';
import { triggerHaptic } from '@/utils/haptics';
import { counterLimits, useCounterStore } from '@/store/counterStore';

export default function CounterScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const {
    count,
    increment,
    decrement,
    reset,
  } = useCounterStore();

  const isAtMax = count >= counterLimits.max;
  const isAtMin = count <= counterLimits.min;
  const isZero = count === 0;

  function handleIncrement() {
    if (isAtMax) return;
    increment();
    triggerHaptic(ImpactFeedbackStyle.Light);
  }

  function handleDecrement() {
    if (isAtMin) return;
    decrement();
    triggerHaptic(ImpactFeedbackStyle.Light);
  }

  function handleSettings() {
    triggerHaptic(ImpactFeedbackStyle.Light);
    router.push('/settings');
  }

  return (
    <SafeAreaView
      style={{ backgroundColor: colors.background }}
      className="flex-1"
      edges={['top']}
    >
      <View className="flex-row justify-between items-center px-6 py-4">
        <View className="w-11" />
        <Text
          style={{ color: colors.textPrimary }}
          className="text-2xl font-semibold"
        >
          Contador
        </Text>
        <Pressable
          onPress={handleSettings}
          style={{ backgroundColor: colors.surfaceSecondary }}
          className="w-11 h-11 items-center justify-center rounded-2xl active:opacity-70"
        >
          <Settings size={20} color={colors.textSecondary} />
        </Pressable>
      </View>

      <CounterDisplay count={count} />

      <CounterControls
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        isAtMax={isAtMax}
        isAtMin={isAtMin}
      />

      <ResetButton onReset={reset} disabled={isZero} />

      <View className="h-4" />
    </SafeAreaView>
  );
}
