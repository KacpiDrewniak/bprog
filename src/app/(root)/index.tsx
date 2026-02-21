import { FingerprintButton } from '@components/FingerprintButton';
import { LoginForm } from '@components/LoginForm';
import { Column } from '@components/ui/Column';
import { Header } from '@components/ui/Header';
import { ImageBackground } from 'expo-image';
import { useMemo } from 'react';
import {
  Alert,
  BackHandler,
  Platform,
  type StyleProp,
  StyleSheet,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function exitApp() {
  if (Platform.OS === 'android') {
    BackHandler.exitApp();
  } else {
    Alert.alert('Ta funkcjonalność nie jest gotowa na IOS');
  }
}

const styles = StyleSheet.create({
  imageBackground: {
    flex: 1,
    justifyContent: 'center',
  },
  contentColumn: {
    backgroundColor: 'white',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  },
  fingerprintWrapper: {
    flex: 1,
  },
});

export default function WelcomeAgain() {
  const insets = useSafeAreaInsets();
  const imageBackgroundStyle: StyleProp<ViewStyle> = useMemo(
    () => [
      styles.imageBackground,
      { paddingTop: insets.top, marginBottom: insets.bottom },
    ],
    [insets.bottom, insets.top],
  );

  return (
    <ImageBackground
      style={imageBackgroundStyle}
      source={require('../../assets/images/background.png')}>
      <Header onPress={exitApp} />
      <Column
        gap="3xl"
        paddingTop="xxl"
        paddingHorizontal="xl"
        flex={1}
        style={styles.contentColumn}>
        <LoginForm />
        <Column
          flex={1}
          justifyContent="center"
          alignItems="center"
          style={styles.fingerprintWrapper}>
          <FingerprintButton />
        </Column>
      </Column>
    </ImageBackground>
  );
}
