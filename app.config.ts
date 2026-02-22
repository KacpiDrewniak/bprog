import { ConfigContext, ExpoConfig } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'bprog Starter',
  slug: 'bprog-react-native-starter',
  version: process.env.npm_package_version,
  orientation: 'portrait',
  icon: 'src/assets/images/icon.png',
  scheme: 'bprog-starter',
  userInterfaceStyle: 'automatic',
  newArchEnabled: true,
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'pl.bprog.starter',
    infoPlist: {
      UIViewControllerBasedStatusBarAppearance: true,
    },
    config: {
      usesNonExemptEncryption: false,
    },
  },
  android: {
    adaptiveIcon: {
      foregroundImage: 'src/assets/images/adaptive-icon.png',
      backgroundColor: '#ffffff',
    },
    package: 'pl.bprog.starter',
  },
  web: {
    bundler: 'metro',
    output: 'static',
    favicon: 'src/assets/images/favicon.png',
  },
  plugins: [
    'expo-router',
    'expo-localization',
    [
      'expo-font',
      {
        fonts: [
          'node_modules/@expo-google-fonts/figtree/400Regular/Figtree_400Regular.ttf',
          'node_modules/@expo-google-fonts/figtree/500Medium/Figtree_500Medium.ttf',
          'node_modules/@expo-google-fonts/figtree/600SemiBold/Figtree_600SemiBold.ttf',
          './node_modules/@react-native-vector-icons/feather/fonts/Feather.ttf',
        ],
      },
    ],
    [
      'expo-build-properties',
      {
        ios: {
          useFrameworks: 'static',
        },
      },
    ],
    'expo-web-browser',
    [
      'expo-splash-screen',
      {
        backgroundColor: '#ffffff',
        image: 'src/assets/images/logo.png',
        dark: {
          image: 'src/assets/images/logo-dark.png',
          backgroundColor: '#000000',
        },
        imageWidth: 200,
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
  },
  extra: {
    ...(config?.extra && typeof config.extra === 'object' ? config.extra : {}),
    eas: {
      projectId: '848eb043-2e29-4499-bfea-d97f0eff15b2',
    },
  },
});
