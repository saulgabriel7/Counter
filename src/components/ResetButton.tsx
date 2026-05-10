import { Pressable, View, Text } from 'react-native';
import { RefreshCw } from 'lucide-react-native';
import { useThemeColors } from '@/hooks/useThemeColors';

interface ResetButtonProps {
  onReset: () => void;
  disabled?: boolean;
}

export function ResetButton({ onReset, disabled }: ResetButtonProps) {
  const colors = useThemeColors();

  return (
    <View className="items-center mt-8">
      <Pressable
        onPress={onReset}
        disabled={disabled}
        style={{ backgroundColor: colors.surfaceSecondary }}
        className={`active:scale-95 active:opacity-80 flex-row items-center px-4 py-3 rounded-3xl ${
          disabled ? 'opacity-40' : 'opacity-100'
        }`}
      >
        <RefreshCw color={colors.textSecondary} size={18} strokeWidth={2} />
        <Text
          style={{ color: colors.textSecondary }}
          className="ml-2 font-medium text-base"
        >
          Zerar
        </Text>
      </Pressable>
    </View>
  );
}
