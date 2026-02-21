import { icons, LucideProps } from 'lucide-react-native';
import { ComponentType } from 'react';

export type IconName = keyof typeof icons;

type Props = {
  name: IconName;
} & LucideProps;

export const Icon = (props: Props) => {
  const iconsMap = icons as Record<string, ComponentType<LucideProps>>;
  const LucideIcon = iconsMap[props.name];

  if (!LucideIcon) {
    return null;
  }

  return <LucideIcon {...props} />;
};
