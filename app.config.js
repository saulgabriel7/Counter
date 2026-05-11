// Configurações do App Expo
const backgroundColor = '#000000'; // Colors.dark.background

module.exports = {
  expo: {
    name: 'Counter App',
    slug: 'counter-app',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'light',
    newArchEnabled: true,
    scheme: 'counter-app',
    splash: {
      image: './assets/splash-icon.png',
      resizeMode: 'contain',
      backgroundColor: backgroundColor,
    },
    ios: {
      supportsTablet: true,
      bundleIdentifier: 'com.counter.app',
    },
    android: {
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: backgroundColor,
      },
      edgeToEdgeEnabled: true,
      package: 'com.counter.app',
    },
    web: {
      favicon: './assets/favicon.png',
      bundler: 'metro',
    },
    plugins: ['expo-router', 'expo-font'],
    extra: {
      eas: {
        projectId: 'b0e769a2-f7a3-4502-b14a-3373a65008ce',
      },
    },
  },
};
