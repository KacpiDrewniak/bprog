import { Icon } from '@components/ui/Icon';
import { router } from 'expo-router';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

const styles = StyleSheet.create({
  circle: {
    borderRadius: 100,
    backgroundColor: '#126AE9',
    width: 56,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export function FingerprintButton() {
  return (
    <TouchableOpacity onPress={() => router.navigate('/applicationRequired')}>
      <View style={styles.circle}>
        <Icon name="Fingerprint" size={20} color="white" />
      </View>
    </TouchableOpacity>
  );
}
