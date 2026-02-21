import { Column } from '@components/ui/Column';
import { Header } from '@components/ui/Header';
import { ImageBackground } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function WelcomeAgain() {
  const r = useSafeAreaInsets();

  return (
    <ImageBackground
      style={{ flex: 1, justifyContent: 'center', paddingTop: r.top }}
      source={require('../../assets/images/background.png')}>
      <Header />
      <Column
        paddingHorizontal="xl"
        paddingVertical="xxl"
        flex={1}
        style={{
          backgroundColor: 'white',
          borderTopLeftRadius: 32,
          borderTopRightRadius: 32,
        }}
        children={undefined}></Column>
    </ImageBackground>
  );
}
