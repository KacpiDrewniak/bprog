import { sizes } from '@constants/sizes';
import { ReactNode } from 'react';
import { FlexAlignType, StyleProp, View, ViewStyle } from 'react-native';
import { useStyles } from 'react-native-unistyles';

type SpacingKey = keyof typeof sizes;

export type ColumnProps = {
  children: ReactNode;
  gap?: SpacingKey;
  flex?: number;
  justifyContent?:
    | 'center'
    | 'flex-start'
    | 'flex-end'
    | 'space-between'
    | 'space-around'
    | 'space-evenly';
  alignItems?: FlexAlignType;
  paddingHorizontal?: SpacingKey;
  paddingVertical?: SpacingKey;
  padding?: SpacingKey;
  paddingTop?: SpacingKey;
  paddingBottom?: SpacingKey;
  style?: StyleProp<ViewStyle>;
  flexDirection?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
};

export const Column = ({
  children,
  gap,
  flex,
  justifyContent,
  alignItems,
  paddingHorizontal,
  paddingVertical,
  paddingTop,
  paddingBottom,
  style,
  flexDirection,
  padding,
}: ColumnProps) => {
  const { theme } = useStyles();

  const computedSpacingStyle: ViewStyle = {
    gap: gap ? theme.sizes[gap] : undefined,
    paddingHorizontal: paddingHorizontal
      ? theme.sizes[paddingHorizontal]
      : undefined,
    paddingTop: paddingTop ? theme.sizes[paddingTop] : undefined,
    paddingBottom: paddingBottom ? theme.sizes[paddingBottom] : undefined,
    paddingVertical: paddingVertical ? theme.sizes[paddingVertical] : undefined,
    padding: padding ? theme.sizes[padding] : undefined,
  };

  const propsStyle: ViewStyle = {
    flexDirection,
    flex,
    justifyContent,
    alignItems,
  };

  return (
    <View style={[computedSpacingStyle, propsStyle, style]}>{children}</View>
  );
};
