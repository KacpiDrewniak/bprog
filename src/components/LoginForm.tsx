import { Button } from '@components/ui/Button';
import { Column } from '@components/ui/Column';
import { StyleSheet } from 'react-native';
import { Text, TextInput } from 'react-native-paper';

const styles = StyleSheet.create({
  title: {
    fontWeight: 'bold',
    fontSize: 32,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#F2F3F4',
    borderRadius: 8,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    paddingBottom: 3,
  },
  primaryButton: {
    backgroundColor: '#126AE9',
    borderRadius: 100,
  },
  primaryButtonLabel: {
    marginVertical: 14,
  },
  secondaryButtonLabel: {
    color: '#126AE9',
    marginVertical: 14,
  },
});

export function LoginForm() {
  return (
    <>
      <Text variant="displayLarge" style={styles.title}>
        Witamy ponownie
      </Text>
      <Column gap="xxl">
        <TextInput
          right={<TextInput.Icon icon="check" color="#08891D" />}
          activeUnderlineColor="#686C76"
          style={styles.input}
          label="Adres e-mail lub numer telefonu"
        />
        <TextInput
          right={<TextInput.Icon icon="eye" />}
          activeUnderlineColor="#686C76"
          style={styles.input}
          label="Hasło"
        />
      </Column>
      <Column paddingVertical="lg" gap="xl">
        <Button
          style={styles.primaryButton}
          labelStyle={styles.primaryButtonLabel}
          mode="contained">
          Zaloguj sie
        </Button>
        <Button labelStyle={styles.secondaryButtonLabel}>
          Zapomniałeś hasła ?
        </Button>
      </Column>
    </>
  );
}
