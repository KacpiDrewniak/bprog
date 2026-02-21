import { Column } from '@components/ui/Column';
import { Header } from '@components/ui/Header';
import { Icon } from '@components/ui/Icon';
import { Row } from '@components/ui/Row';
import { Image } from 'expo-image';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ApplicationRequired() {
  const r = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, justifyContent: 'center', paddingTop: r.top }}>
      <Header isDark />
      <Column flex={1} paddingHorizontal="xxl" style={{ gap: 40 }}>
        <Column
          gap="xl"
          paddingVertical="4xl"
          style={{
            backgroundColor: 'white',
            borderTopLeftRadius: 32,
            borderTopRightRadius: 32,
          }}>
          <Text
            style={{
              fontSize: 14,
              textAlign: 'center',
              color: '#686C76',
            }}>
            Witaj Dawid
          </Text>
          <Text
            style={{
              fontWeight: 'bold',
              fontSize: 29,
              textAlign: 'center',
            }}>
            Złóż wniosek o dołączenie do programu Jarosławska Karta Miejska
          </Text>
          <Text
            style={{
              fontSize: 14,
              textAlign: 'center',
              color: '#686C76',
            }}>
            Pierwszym krokiem, który należy zrobić, aby w pełni korzystać z
            możliwości Karty Mieszkańca jest złożenie wniosku o dołączenie do
            programu.
          </Text>
        </Column>
        <Column gap="xl">
          <TouchableOpacity
            style={{
              padding: 16,
              flexDirection: 'row',
              borderColor: '#EFF0F4',
              borderWidth: 1,
              borderRadius: 12,
              alignItems: 'center',
            }}>
            <Row flex={1} style={{ gap: 12 }} alignItems="center">
              <Image
                source={require('../../assets/images/mObywatel.png')}
                style={{ width: 56, height: 56, borderRadius: 16 }}
              />
              <Column
                flex={1}
                style={{ gap: 6, minWidth: 0, alignItems: 'flex-start' }}>
                <Text
                  style={{
                    fontWeight: '500',
                    color: '#0464D0',
                    backgroundColor: '#D6EBFF',
                    paddingVertical: 2,
                    paddingHorizontal: 8,
                    borderRadius: 12,
                  }}>
                  Najszybciej
                </Text>
                <Text
                  style={{
                    fontSize: 16,
                    textAlign: 'left',
                    color: '#172029',
                  }}>
                  Użyj danych z mObywatel
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    textAlign: 'left',
                    color: '#686C76',
                  }}>
                  Szybkie składanie wniosku za pomocą aplikacji mObywatel
                </Text>
              </Column>
            </Row>
            <Icon name="ChevronRight" size={20} color="#686C76" />
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              padding: 16,
              flexDirection: 'row',
              borderColor: '#EFF0F4',
              borderWidth: 1,
              borderRadius: 12,
              alignItems: 'center',
            }}>
            <Row alignItems="center" flex={1} style={{ gap: 12 }}>
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 100,
                  backgroundColor: '#DBE9FC',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Icon name="Pencil" size={20} color="#126AE9" />
              </View>
              <Column flex={1} style={{ gap: 6, minWidth: 0 }}>
                <Text
                  style={{
                    fontSize: 16,
                    textAlign: 'left',
                    color: '#172029',
                    fontWeight: '500',
                  }}>
                  Standardowe wypełnienie wniosku
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    textAlign: 'left',
                    color: '#686C76',
                  }}>
                  Złóż wniosek wypełniając formularz ręcznie
                </Text>
              </Column>
            </Row>
            <Icon name="ChevronRight" size={20} color="#686C76" />
          </TouchableOpacity>
        </Column>
      </Column>
    </View>
  );
}

const s = StyleSheet.create({
  summaryContainer: {
    backgroundColor: '126AE9',
    borderRadius: 100,
  },
  item: {},
});
