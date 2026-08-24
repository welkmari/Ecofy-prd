import { CaretRightIcon } from 'phosphor-react-native/src/icons/CaretRight';
import { StyleSheet } from 'react-native';

import { Box } from '@ui/box';
import { HStack } from '@ui/hstack';
import { Pressable } from '@ui/pressable';
import { Text } from '@ui/text';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';

export function WeeklySpendingCard() {
  const { colors, isDark } = useAppTheme();
  return (
    <Box style={[styles.card, { backgroundColor: colors.surface, borderColor: isDark ? colors.border : '#EEF0F2' }, !isDark && styles.cardLight]}>
      <HStack style={styles.heading}>
        <Text style={[styles.title, { color: colors.text }]}>Weekly Spending</Text>
        <Pressable accessibilityLabel="Abrir relatório, em breve" accessibilityRole="button" accessibilityState={{ disabled: true }} style={styles.reportButton}>
          <Text style={[styles.reportLabel, { color: colors.action }]}>View Report</Text>
          <CaretRightIcon color={colors.action} size={16} weight="bold" />
        </Pressable>
      </HStack>
      <HStack style={styles.days}>
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
          <Text key={day} style={[styles.day, { color: day === 'Wed' ? colors.text : colors.textSecondary }]}>{day}</Text>
        ))}
      </HStack>
    </Box>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 16, borderWidth: 1, height: 300, justifyContent: 'space-between', padding: 24 },
  cardLight: { elevation: 2, shadowColor: '#1A2B3C', shadowOffset: { height: 3, width: 0 }, shadowOpacity: 0.06, shadowRadius: 8 },
  heading: { alignItems: 'center', justifyContent: 'space-between' },
  title: { fontFamily: fontFamilies.bold, fontSize: 20 },
  reportButton: { alignItems: 'center', flexDirection: 'row', gap: 6, minHeight: 44, paddingHorizontal: 4 },
  reportLabel: { fontFamily: fontFamilies.semibold, fontSize: 13 },
  days: { justifyContent: 'space-between' },
  day: { fontFamily: fontFamilies.semibold, fontSize: 12 },
});
