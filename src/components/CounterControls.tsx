import { Pressable, View } from 'react-native';
import { Minus, Plus } from 'lucide-react-native';
import { useThemeColors } from '@/hooks/useThemeColors';

interface CounterControlsProps {
  onIncrement: () => void;
  onDecrement: () => void;
  isAtMax: boolean;
  isAtMin: boolean;
}

export function CounterControls({
  onIncrement,
  onDecrement,
  isAtMax,
  isAtMin,
}: CounterControlsProps) {
  const colors = useThemeColors();

  return (
    <View className="flex-row justify-center items-center gap-6">
      <Pressable
        onPress={onDecrement}
        disabled={isAtMin}
        style={{ backgroundColor: colors.surfaceSecondary }}
        className={`active:scale-95 active:opacity-80 w-[100px] h-[100px] rounded-full justify-center items-center ${
          isAtMin ? 'opacity-50' : 'opacity-100'
        }`}
      >
        <Minus color={colors.textPrimary} size={40} strokeWidth={2.5} />
      </Pressable>

      <Pressable
        onPress={onIncrement}
        disabled={isAtMax}
        style={{ backgroundColor: colors.primary }}
        className={`active:scale-95 active:opacity-80 w-[100px] h-[100px] rounded-full justify-center items-center ${
          isAtMax ? 'opacity-50' : 'opacity-100'
        }`}
      >
        <Plus color="#ffffff" size={36} strokeWidth={2.5} />
      </Pressable>
    </View>
  );
}
