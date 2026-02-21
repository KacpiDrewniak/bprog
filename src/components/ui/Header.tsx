import { Column } from '@components/ui/Column';
import { IconButton } from '@components/ui/IconButton';
import { Row } from '@components/ui/Row';
import { useKeyboardVisible } from '@hooks';
import { Image } from 'expo-image';
import { useEffect } from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

const PANORAMA_HEIGHT_OPEN = 120;
const PANORAMA_HEIGHT_KEYBOARD = 0;

const styles = StyleSheet.create({
  logo: {
    width: 200,
    height: 32,
  },
  panoramaContainer: {
    overflow: 'hidden',
    maxWidth: '100%',
  },
});

type Props = { isDark?: boolean; onPress?: () => void };

export const Header = ({ isDark = false, onPress }: Props) => {
  const { width: windowWidth } = useWindowDimensions();
  const isKeyboardVisible = useKeyboardVisible();
  const height = useSharedValue(PANORAMA_HEIGHT_OPEN);

  useEffect(() => {
    height.value = withTiming(
      isKeyboardVisible ? PANORAMA_HEIGHT_KEYBOARD : PANORAMA_HEIGHT_OPEN,
      {
        duration: 180,
      },
    );
  }, [isKeyboardVisible, height]);

  const panoramaAnimatedStyle = useAnimatedStyle(() => ({
    height: height.value,
  }));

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
      <Animated.View style={[styles.panoramaContainer, panoramaAnimatedStyle]}>
        <Image
          contentFit="cover"
          style={{ width: windowWidth, height: PANORAMA_HEIGHT_OPEN }}
          source={require('../../assets/images/panorama.png')}
        />
      </Animated.View>
    </Column>
  );
};
