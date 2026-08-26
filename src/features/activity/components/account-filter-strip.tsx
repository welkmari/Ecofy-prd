import { ScrollView, StyleSheet } from 'react-native';

import { Pressable } from '@ui/pressable';
import { Text } from '@ui/text';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';
import { accountFilters } from '../data/activity.mock';

type AccountFilterStripProps = {
  onSelect: (filterId: string) => void;
  selectedId: string;
};

export function AccountFilterStrip({ onSelect, selectedId }: AccountFilterStripProps) {
  const { colors } = useAppTheme();

  return (
    <ScrollView
      contentContainerStyle={styles.content}
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroller}>
      {accountFilters.map((filter) => {
        const selected = filter.id === selectedId;
        return (
          <Pressable
            accessibilityLabel={`Filter by ${filter.label}`}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            key={filter.id}
            onPress={() => onSelect(filter.id)}
            style={[
              styles.chip,
              {
                backgroundColor: selected ? '#5CB8FD' : 'transparent',
                borderColor: selected ? '#5CB8FD' : colors.border,
              },
            ]}>
            <Text style={[styles.label, { color: selected ? '#00476E' : colors.text }]}>{filter.label}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  chip: { alignItems: 'center', borderRadius: 999, borderWidth: 1, minHeight: 48, justifyContent: 'center', paddingHorizontal: 17 },
  content: { gap: 8, paddingRight: 16 },
  label: { fontFamily: fontFamilies.semibold, fontSize: 13, letterSpacing: 0.2 },
  scroller: { flexGrow: 0 },
});
