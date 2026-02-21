import { Column } from '@components/ui/Column';
import { StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    color: '#686C76',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 29,
    textAlign: 'center',
  },
});

export function ApplicationRequiredIntro() {
  return (
    <Column gap="xl" paddingVertical="4xl" style={styles.container}>
      <Text style={styles.subtitle}>Witaj, Dawid</Text>
      <Text style={styles.title}>
        Złóż wniosek o dołączenie do programu Jarosławska Karta Miejska
      </Text>
      <Text style={styles.subtitle}>
        Pierwszym krokiem, który należy zrobić, aby w pełni korzystać z
        możliwości Karty Mieszkańca jest złożenie wniosku o dołączenie do
        programu.
      </Text>
    </Column>
  );
}
