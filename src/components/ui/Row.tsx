import { Column, ColumnProps } from '@components/ui/Column';

export const Row = (props: Omit<ColumnProps, 'flexDirection'>) => {
  return <Column {...props} flexDirection="row" />;
};
