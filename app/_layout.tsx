import '../src/global.css';
import { useEffect } from 'react';
import { useFonts, DMSans_400Regular, DMSans_500Medium } from '@expo-google-fonts/dm-sans';
import { SpaceMono_700Bold } from '@expo-google-fonts/space-mono';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { useColorScheme } from 'nativewind';
import { usePreferencesStore } from '@/store/preferencesStore';
import { Colors } from '@/constants/tokens';

export default function RootLayout() {
  const theme = usePreferencesStore((s) => s.theme);
  const { setColorScheme } = useColorScheme();
  const colors = Colors[theme];

  // Sincroniza a preferência do usuário com o NativeWind
  useEffect(() => {
    setColorScheme(theme);
  }, [theme, setColorScheme]);

  const [fontsLoaded, fontError] = useFonts({
    DMSans_400Regular,
    DMSans_500Medium,
    SpaceMono_700Bold,
  });

  if (!fontsLoaded && !fontError) {
    return (
      <View className="flex-1 bg-background dark:bg-background-dark" />
    );
  }

  return (
    <>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
          animation: 'slide_from_right',
        }}
      />
    </>
  );
}
