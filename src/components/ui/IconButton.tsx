import { StyleProp, TouchableOpacity, View, ViewStyle } from 'react-native';
import { useSharedValue, withTiming } from 'react-native-reanimated';
import { createStyleSheet, useStyles } from 'react-native-unistyles';

import { Icon, IconName } from './Icon';

type Props = {
  onPress: () => void;
  icon: IconName;
  iconColor?: string;
  style?: StyleProp<ViewStyle>;
  activeColor?: string;
};

export const IconButton = ({ onPress, icon, iconColor, style }: Props) => {
  const { styles } = useStyles(stylesheet);
  const animatedColor = useSharedValue(0);

  const handlePressIn = () => {
    animatedColor.value = withTiming(1, { duration: 100 });
  };

  const handlePressOut = () => {
    animatedColor.value = withTiming(0, { duration: 100 });
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.container, style]}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}>
      <View style={[styles.iconContainer]}>
        <Icon name={icon} color={iconColor} />
      </View>
    </TouchableOpacity>
  );
};

const stylesheet = createStyleSheet(({ colors }) => ({
  container: {
    backgroundColor: 'transparent',
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 1,
  },
}));
