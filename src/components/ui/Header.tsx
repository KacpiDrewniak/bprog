import { Column } from '@components/ui/Column';
import { IconButton } from '@components/ui/IconButton';
import { Row } from '@components/ui/Row';
import { Image } from 'expo-image';

export const Header = ({ isDark = false }) => {
  return (
    <Column>
      <Row
        paddingVertical="xl"
        justifyContent="space-between"
        alignItems="center">
        <IconButton iconColor="white" icon="ArrowLeft" onPress={() => {}} />
        <Image
          contentFit="contain"
          style={{ width: 200, height: 32 }}
          source={
            isDark
              ? require('../../assets/images/big-logo-dark.png')
              : require('../../assets/images/big-logo.png')
          }
        />
        <IconButton
          iconColor="transparent"
          icon="ArrowLeft"
          onPress={() => {}}
        />
      </Row>
      <Image
        style={{ height: 120 }}
        source={require('../../assets/images/panorama.png')}
      />
    </Column>
  );
};
