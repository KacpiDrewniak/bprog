import { ImageBackground } from 'expo-image';
import { router } from 'expo-router';
import { Button } from 'react-native';
import { Text } from 'react-native-paper';

export default function ApplicationRequired() {
  return (
    <ImageBackground style={{ flex: 1, justifyContent: 'center' }}>
      <Text>asdads</Text>
      <Button
        title="tttt"
        onPress={() => {
          router.navigate('/applicationRequired');
        }}
      />
    </ImageBackground>
  );
}
