import {
  ApplicationOptionCard,
  ApplicationOptionCardIconCircle,
  ApplicationOptionCardLeftImage,
} from '@components/ApplicationOptionCard';
import { ApplicationRequiredIntro } from '@components/ApplicationRequiredIntro';
import { Column } from '@components/ui/Column';
import { Header } from '@components/ui/Header';
import { useMemo } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
  },
  content: {
    gap: 40,
  },
});

export default function ApplicationRequired() {
  const insets = useSafeAreaInsets();
  const screenStyle: (
    | { flex: number; justifyContent: string }
    | { paddingTop: number }
  )[] = useMemo(
    () => [styles.screen, { paddingTop: insets.top }],
    [insets.top],
  );

  const showInProgress = () => {
    Alert.alert('Ta funkcjonalność nie jest jeszcze zaimplementowana');
  };

  return (
    <View style={screenStyle}>
      <Header isDark />
      <Column flex={1} paddingHorizontal="xxl" style={styles.content}>
        <ApplicationRequiredIntro />
        <Column gap="xl">
          <ApplicationOptionCard
            onPress={showInProgress}
            left={
              <ApplicationOptionCardLeftImage
                source={require('../../assets/images/mObywatel.png')}
              />
            }
            badge="Najszybciej"
            title="Użyj danych z mObywatel"
            description="Szybkie składanie wniosku za pomocą aplikacji mObywatel"
          />
          <ApplicationOptionCard
            onPress={showInProgress}
            left={<ApplicationOptionCardIconCircle icon="Pencil" />}
            title="Standardowe wypełnienie wniosku"
            description="Złóż wniosek wypełniając formularz ręcznie"
          />
        </Column>
      </Column>
    </View>
  );
}
