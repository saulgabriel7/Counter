import { View, Text, Pressable, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Sun, Moon, Vibrate } from 'lucide-react-native';
import { usePreferencesStore } from '@/store/preferencesStore';
import { useThemeColors } from '@/hooks/useThemeColors';
import { triggerHaptic } from '@/utils/haptics';
import { ImpactFeedbackStyle } from 'expo-haptics';

export default function SettingsScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const { theme, haptics, toggleTheme, toggleHaptics } = usePreferencesStore();
  const isDark = theme === 'dark';

  function handleBack() {
    triggerHaptic(ImpactFeedbackStyle.Light);
    router.back();
  }

  return (
    <SafeAreaView
      style={{ backgroundColor: colors.background }}
      className="flex-1"
      edges={['top']}
    >
      {/* Header */}
      <View className="flex-row justify-between items-center px-6 py-4">
        <Pressable
          onPress={handleBack}
          style={{ backgroundColor: colors.surfaceSecondary }}
          className="w-11 h-11 items-center justify-center rounded-2xl"
        >
          <ArrowLeft size={22} color={colors.textPrimary} />
        </Pressable>

        <Text
          style={{ color: colors.textPrimary }}
          className="text-2xl font-semibold"
        >
          Ajustes
        </Text>

        <View className="w-11" />
      </View>

      <View className="px-6 mt-4 gap-3">
        <Text
          style={{ color: colors.textSecondary }}
          className="text-xs font-semibold uppercase tracking-wider mb-1"
        >
          Aparência
        </Text>

        <View style={{ backgroundColor: colors.surfaceSecondary }} className="rounded-2xl overflow-hidden">
          <View className="flex-row items-center justify-between px-5 py-4">
            <View className="flex-row items-center gap-3">
              {isDark ? (
                <Moon size={20} color={colors.primary} />
              ) : (
                <Sun size={20} color={colors.primary} />
              )}
              <View>
                <Text
                  style={{ color: colors.textPrimary }}
                  className="text-base font-medium"
                >
                  Tema escuro
                </Text>
                <Text
                  style={{ color: colors.textSecondary }}
                  className="text-sm mt-0.5"
                >
                  {isDark ? 'Ativado' : 'Desativado'}
                </Text>
              </View>
            </View>
            <Switch
              value={isDark}
              onValueChange={() => {
                triggerHaptic(ImpactFeedbackStyle.Light);
                toggleTheme();
              }}
              trackColor={{
                false: colors.border,
                true: colors.primary,
              }}
              thumbColor="#ffffff"
            />
          </View>
        </View>

        <Text
          style={{ color: colors.textSecondary }}
          className="text-xs font-semibold uppercase tracking-wider mt-4 mb-1"
        >
          Interação
        </Text>

        <View style={{ backgroundColor: colors.surfaceSecondary }} className="rounded-2xl overflow-hidden">
          <View className="flex-row items-center justify-between px-5 py-4">
            <View className="flex-row items-center gap-3">
              <Vibrate size={20} color={colors.primary} />
              <View>
                <Text
                  style={{ color: colors.textPrimary }}
                  className="text-base font-medium"
                >
                  Vibração
                </Text>
                <Text
                  style={{ color: colors.textSecondary }}
                  className="text-sm mt-0.5"
                >
                  {haptics ? 'Ativada' : 'Desativada'}
                </Text>
              </View>
            </View>
            <Switch
              value={haptics}
              onValueChange={() => {
                triggerHaptic(ImpactFeedbackStyle.Light);
                toggleHaptics();
              }}
              trackColor={{
                false: colors.border,
                true: colors.primary,
              }}
              thumbColor="#ffffff"
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
