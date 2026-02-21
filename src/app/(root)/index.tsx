import { Button } from '@components/ui/Button';
import { Column } from '@components/ui/Column';
import { Header } from '@components/ui/Header';
import { Icon } from '@components/ui/Icon';
import { ImageBackground } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text, TextInput } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function WelcomeAgain() {
  const r = useSafeAreaInsets();

  return (
    <ImageBackground
      style={{ flex: 1, justifyContent: 'center', paddingTop: r.top }}
      source={require('../../assets/images/background.png')}>
      <Header />
      <Column
        gap="3xl"
        paddingHorizontal="xl"
        paddingVertical="xxl"
        flex={1}
        style={{
          backgroundColor: 'white',
          borderTopLeftRadius: 32,
          borderTopRightRadius: 32,
        }}>
        <Text
          variant="displayLarge"
          style={{
            fontWeight: 'bold',
            fontSize: 32,
            textAlign: 'center',
          }}>
          Witamy ponownie
        </Text>
        <Column gap="xxl">
          <TextInput
            right={<TextInput.Icon icon="check" color="#08891D" />}
            activeUnderlineColor="#686C76"
            style={{
              backgroundColor: '#F2F3F4',
              borderRadius: 8,
              borderTopLeftRadius: 8,
              borderTopRightRadius: 8,
              paddingBottom: 3,
            }}
            // value="dawid@bprog.pl"
            label="Adres e-mail lub numer telefonu"
          />
          <TextInput
            right={<TextInput.Icon icon="eye" />}
            activeUnderlineColor="#686C76"
            style={{
              backgroundColor: '#F2F3F4',
              borderRadius: 8,
              borderTopLeftRadius: 8,
              borderTopRightRadius: 8,
              paddingBottom: 3,
            }}
            // value="dawid@bprog.pl"
            label="Hasło"
          />
        </Column>
        <Column paddingVertical="lg" gap="xl">
          <Button
            style={{ backgroundColor: '#126AE9', borderRadius: 100 }}
            labelStyle={{ marginVertical: 14 }}
            mode="contained">
            Zaloguj sie
          </Button>
          <Button labelStyle={{ color: '#126AE9', marginVertical: 14 }}>
            Zapomniałeś hasła ?
          </Button>
        </Column>
        <Column flex={1} justifyContent="center" alignItems="center">
          <TouchableOpacity
            onPress={() => {
              router.navigate('/applicationRequired');
            }}>
            <View
              style={{
                borderRadius: 100,
                backgroundColor: '#126AE9',
                width: 56,
                height: 56,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Icon name="Fingerprint" size={20} color="white" />
            </View>
          </TouchableOpacity>
        </Column>
      </Column>
    </ImageBackground>
  );
}

const s = StyleSheet.create({
  summaryContainer: {
    backgroundColor: '126AE9',
    borderRadius: 100,
  },
  item: {},
});
