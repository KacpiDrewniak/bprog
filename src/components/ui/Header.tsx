import { Column } from '@components/ui/Column';
import { IconButton } from '@components/ui/IconButton';
import { Row } from '@components/ui/Row';
import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  logo: {
    width: 200,
    height: 32,
  },
  panorama: {
    height: 120,
  },
});

type Props = { isDark?: boolean; onPress?: () => void };

export const Header = ({ isDark = false, onPress }: Props) => {
  return (
    <Column>
      <Row
        paddingVertical="xl"
        justifyContent="space-between"
        alignItems="center">
        <IconButton iconColor="white" icon="ArrowLeft" onPress={onPress} />
        <Image
          contentFit="contain"
          style={styles.logo}
          source={
            isDark
              ? require('../../assets/images/big-logo-dark.png')
              : require('../../assets/images/big-logo.png')
          }
        />
        <IconButton
          iconColor="transparent"
          icon="ArrowLeft"
          onPress={onPress}
        />
      </Row>
      <Image
        style={styles.panorama}
        source={require('../../assets/images/panorama.png')}
      />
    </Column>
  );
};
