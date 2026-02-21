import { Icon, IconName } from '@components/ui/Icon';
import { sizes as SPACING } from '@constants/sizes';
import * as Haptics from 'expo-haptics';
import React from 'react';
import { Button as RnButton, ButtonProps, useTheme } from 'react-native-paper';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { createStyleSheet, useStyles } from 'react-native-unistyles';

type Props = {
  icon?: IconName;
  iconPlacement?: 'left' | 'right';
} & Omit<ButtonProps, 'icon'>;

export const Button = ({
  icon,
  iconPlacement = 'left',
  contentStyle,
  children,
  disabled,
  onPressIn,
  onPressOut,
  ...rest
}: Props) => {
  const { styles } = useStyles(stylesheet);
  const scale = useSharedValue(1);
  const paperTheme = useTheme();

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  // Global "outline" color has different color
  const buttonTheme =
    rest.mode === 'outlined'
      ? {
          ...paperTheme,
          colors: {
            ...paperTheme.colors,
            outline: paperTheme.colors.primary,
          },
        }
      : paperTheme;

  return (
    <Animated.View style={animatedStyle}>
      <RnButton
        {...rest}
        theme={buttonTheme}
        icon={
          icon
            ? ({ color }) => (
                <Icon name={icon} size={SPACING.md} color={color} />
              )
            : undefined
        }
        disabled={disabled}
        onPressIn={e => {
          if (!disabled) {
            cancelAnimation(scale);
            scale.value = withSpring(0.95);
            Haptics.selectionAsync();
          }
          onPressIn?.(e);
        }}
        onPressOut={e => {
          if (!disabled) {
            cancelAnimation(scale);
            scale.value = withSpring(1);
          }
          onPressOut?.(e);
        }}
        contentStyle={[
          styles.content,
          iconPlacement === 'right' && styles.contentWithRightIcon,
          contentStyle,
        ]}>
        {children}
      </RnButton>
    </Animated.View>
  );
};

const stylesheet = createStyleSheet(() => ({
  content: {
    paddingVertical: SPACING.lg / 2,
  },
  contentWithRightIcon: {
    flexDirection: 'row-reverse',
  },
}));
