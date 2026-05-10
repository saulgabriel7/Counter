import { View, Text } from 'react-native';
import { useThemeColors } from '@/hooks/useThemeColors';

export function CounterDisplay({ count }: { count: number }) {
  const colors = useThemeColors();

  return (
    <View className="flex-1 justify-center items-center">
      <Text
        style={{ color: colors.textPrimary }}
        className="font-medium text-[120px] leading-[140px]"
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {count}
      </Text>
    </View>
  );
}
