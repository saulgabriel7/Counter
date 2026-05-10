import { View, Text } from 'react-native';
import { Link, Stack } from 'expo-router';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Não encontrado' }} />
      <View className="flex-1 items-center justify-center bg-background-primary p-6">
        <Text className="mb-4 font-sans-medium text-[20px] text-text-primary">
          Tela não encontrada
        </Text>
        <Link
          href="/"
          className="font-sans text-base text-accent-inc"
        >
          Voltar ao contador
        </Link>
      </View>
    </>
  );
}
