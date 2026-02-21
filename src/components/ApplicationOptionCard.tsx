import { Column } from '@components/ui/Column';
import { Icon, IconName } from '@components/ui/Icon';
import { Row } from '@components/ui/Row';
import { Image, type ImageProps } from 'expo-image';
import { ReactNode } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from 'react-native-paper';

const styles = StyleSheet.create({
  card: {
    padding: 16,
    flexDirection: 'row',
    borderColor: '#EFF0F4',
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
  },
  rowContent: {
    gap: 12,
  },
  leftImage: {
    width: 56,
    height: 56,
    borderRadius: 16,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 100,
    backgroundColor: '#DBE9FC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    marginBottom: 2,
    fontWeight: '500',
    color: '#0464D0',
    backgroundColor: '#D6EBFF',
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  title: {
    fontSize: 16,
    textAlign: 'left',
    color: '#172029',
    fontWeight: '500',
  },
  description: {
    fontSize: 12,
    textAlign: 'left',
    color: '#686C76',
  },
  contentColumn: {
    gap: 4,
    minWidth: 0,
    alignItems: 'flex-start' as const,
  },
});

type Props = {
  left: ReactNode;
  badge?: string;
  title: string;
  description: string;
  onPress?: () => void;
  accessibilityLabel?: string;
  accessibilityHint?: string;
};

export function ApplicationOptionCard({
  left,
  badge,
  title,
  description,
  onPress,
  accessibilityLabel = title,
  accessibilityHint = description,
}: Props) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={1}
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}>
      <Row flex={1} style={styles.rowContent} alignItems="center">
        {left}
        <Column flex={1} style={styles.contentColumn}>
          {badge != null && <Text style={styles.badge}>{badge}</Text>}
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
        </Column>
      </Row>
      <Icon name="ChevronRight" size={20} color="#686C76" />
    </TouchableOpacity>
  );
}

export function ApplicationOptionCardLeftImage({
  source,
}: {
  source: ImageProps['source'];
}) {
  return <Image source={source} style={styles.leftImage} />;
}

export function ApplicationOptionCardIconCircle({ icon }: { icon: IconName }) {
  return (
    <View style={styles.iconCircle}>
      <Icon name={icon} size={20} color="#126AE9" />
    </View>
  );
}
