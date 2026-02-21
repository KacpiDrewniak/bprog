import { Button } from '@components/ui/Button';
import { Column } from '@components/ui/Column';
import { router } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { StyleSheet } from 'react-native';
import { Text, TextInput } from 'react-native-paper';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8, 'Hasło musi mieć minimum 8 znaków'),
});

const emailSchema = loginSchema.shape.email;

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
  primaryButtonDisabled: {
    opacity: 0.75,
  },
  primaryButtonLabel: {
    color: 'white',
    marginVertical: 14,
  },
  secondaryButtonLabel: {
    color: '#126AE9',
    marginVertical: 14,
  },
});

export function LoginForm() {
  const [hide, setHide] = useState(true);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('dawid@bprog.pl');
  const [password, setPassword] = useState('Test12345');

  const emailResult = emailSchema.safeParse(email);
  const emailValid = emailResult.success;
  const parseResult = loginSchema.safeParse({ email, password });
  const canSubmit = parseResult.success;

  const handleLogin = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      router.navigate('/applicationRequired');
      setLoading(false);
    }, 1000);
  }, []);

  const togglePasswordVisibility = useCallback(() => {
    setHide(h => !h);
  }, []);

  const emailRight = useMemo(
    () =>
      emailValid ? (
        <TextInput.Icon icon="check" color="#08891D" />
      ) : undefined,
    [emailValid],
  );

  const passwordRight = useMemo(
    () => (
      <TextInput.Icon
        onPress={togglePasswordVisibility}
        icon={hide ? 'eye' : 'eye-off'}
      />
    ),
    [hide, togglePasswordVisibility],
  );

  return (
    <>
      <Text variant="displayLarge" style={styles.title}>
        Witamy ponownie
      </Text>
      <Column gap="xxl">
        <TextInput
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          right={emailRight}
          activeUnderlineColor="#686C76"
          style={styles.input}
          label="Adres e-mail lub numer telefonu"
          error={email.length > 0 && !emailValid}
          accessibilityLabel="Adres e-mail lub numer telefonu"
          accessibilityHint="Wpisz adres e-mail lub numer telefonu"
        />
        <TextInput
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!hide}
          right={passwordRight}
          activeUnderlineColor="#686C76"
          style={styles.input}
          label="Hasło"
          accessibilityLabel="Hasło"
          accessibilityHint="Wpisz hasło, minimum 8 znaków"
        />
      </Column>
      <Column paddingVertical="lg" gap="xl">
        <Button
          onPress={handleLogin}
          loading={loading}
          style={[
            styles.primaryButton,
            (!canSubmit || loading) && styles.primaryButtonDisabled,
          ]}
          labelStyle={styles.primaryButtonLabel}
          mode="contained"
          disabled={!canSubmit || loading}
          accessibilityLabel="Zaloguj się"
          accessibilityHint="Zaloguj się do aplikacji po wypełnieniu e-mail i hasła">
          Zaloguj się
        </Button>
        <Button
          onPress={() => {}}
          labelStyle={styles.secondaryButtonLabel}
          accessibilityLabel="Zapomniałeś hasła?"
          accessibilityHint="Odzyskaj dostęp do konta">
          Zapomniałeś hasła?
        </Button>
      </Column>
    </>
  );
}
