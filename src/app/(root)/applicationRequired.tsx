import {
  ApplicationOptionCard,
  ApplicationOptionCardIconCircle,
  ApplicationOptionCardLeftImage,
} from '@components/ApplicationOptionCard';
import { ApplicationRequiredIntro } from '@components/ApplicationRequiredIntro';
import { Column } from '@components/ui/Column';
import { Header } from '@components/ui/Header';
import { useMemo } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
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
  const screenStyle: ViewStyle = useMemo(
    () => [styles.screen, { paddingTop: insets.top }],
    [insets.top],
  );

  return (
    <View style={screenStyle}>
      <Header isDark />
      <Column flex={1} paddingHorizontal="xxl" style={styles.content}>
        <ApplicationRequiredIntro />
        <Column gap="xl">
          <ApplicationOptionCard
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
            left={<ApplicationOptionCardIconCircle icon="Pencil" />}
            title="Standardowe wypełnienie wniosku"
            description="Złóż wniosek wypełniając formularz ręcznie"
          />
        </Column>
      </Column>
    </View>
  );
}
