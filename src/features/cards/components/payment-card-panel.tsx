import { ContactlessPaymentIcon } from 'phosphor-react-native/src/icons/ContactlessPayment';
import { StyleSheet, View } from 'react-native';

import { HStack } from '@ui/hstack';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { fontFamilies } from '@/design-system/tokens/typography';
import type { PaymentCard } from '../model/cards.types';

export function PaymentCardPanel({ card }: { card: PaymentCard }) {
  const validThrough = `${String(card.validThroughMonth).padStart(2, '0')}/${String(card.validThroughYear).slice(-2)}`;
  return (
    <VStack accessibilityLabel={`${card.productName}, ending in ${card.lastFour}`} style={styles.card}>
      <HStack style={styles.topRow}>
        <VStack style={styles.bankCopy}>
          <Text style={styles.product}>{card.productName}</Text>
          <Text style={styles.bank}>{card.institution}</Text>
        </VStack>
        <ContactlessPaymentIcon color="#E8F2FF" size={38} weight="bold" />
      </HStack>
      <Text style={styles.cardNumber}>••••  ••••  ••••  {card.lastFour}</Text>
      <HStack style={styles.bottomRow}>
        <VStack style={styles.detail}>
          <Text style={styles.detailLabel}>CARDHOLDER NAME</Text>
          <Text numberOfLines={1} style={styles.detailValue}>{card.cardholderName}</Text>
        </VStack>
        <VStack style={styles.validity}>
          <Text style={styles.detailLabel}>VALID THRU</Text>
          <Text style={styles.detailValue}>{validThrough}</Text>
        </VStack>
        <HStack accessibilityLabel="Mastercard" style={styles.network}>
          <View style={[styles.networkCircle, styles.networkLeft]} />
          <View style={[styles.networkCircle, styles.networkRight]} />
        </HStack>
      </HStack>
    </VStack>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#26394D', borderColor: '#182A3B', borderRadius: 14, borderWidth: 1, gap: 26, minHeight: 228, padding: 24 },
  topRow: { alignItems: 'flex-start', justifyContent: 'space-between' },
  bankCopy: { gap: 8 },
  product: { color: '#D5E2F1', fontFamily: fontFamilies.medium, fontSize: 13, letterSpacing: 1.6 },
  bank: { color: '#FFFFFF', fontFamily: fontFamilies.regular, fontSize: 19 },
  cardNumber: { color: '#FFFFFF', fontFamily: fontFamilies.medium, fontSize: 26, letterSpacing: 4, lineHeight: 34 },
  bottomRow: { alignItems: 'flex-end', justifyContent: 'space-between' },
  detail: { flex: 1, gap: 6, minWidth: 0 },
  validity: { gap: 6, width: 94 },
  detailLabel: { color: '#D5E2F1', fontFamily: fontFamilies.medium, fontSize: 12, letterSpacing: 1.1 },
  detailValue: { color: '#FFFFFF', fontFamily: fontFamilies.regular, fontSize: 17 },
  network: { height: 36, width: 58 },
  networkCircle: { borderRadius: 18, height: 36, position: 'absolute', width: 36 },
  networkLeft: { backgroundColor: '#B53038', left: 0 },
  networkRight: { backgroundColor: '#4B99D1', right: 0 },
});
