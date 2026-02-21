import { Icon } from '@components/ui/Icon';
import { router } from 'expo-router';
import { useCallback } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

const styles = StyleSheet.create({
  circle: {
    borderRadius: 100,
    backgroundColor: '#126AE9',
    width: 56,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 8,
    borderColor: '#126AE933',
  },
  outer: {
    borderRadius: 100,
    borderWidth: 10,
    borderColor: '#126AE933',
  },
});

export function FingerprintButton() {
  const onPress = useCallback(() => {
    router.navigate('/applicationRequired');
  }, []);

  return (
    <TouchableOpacity
      style={styles.outer}
      onPress={onPress}
      accessibilityLabel="Logowanie odciskiem palca"
      accessibilityHint="Przejdź dalej używając odcisku palca">
      <View style={styles.circle}>
        <Icon name="Fingerprint" size={20} color="white" />
      </View>
    </TouchableOpacity>
  );
}
