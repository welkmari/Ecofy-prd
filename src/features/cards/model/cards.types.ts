export type CardPurchaseIcon = 'food' | 'fuel' | 'shopping' | 'subscription';

export type CardPurchase = {
  id: string;
  merchant: string;
  category: string;
  dateLabel: string;
  amountCents: number;
  icon: CardPurchaseIcon;
};

export type PaymentCard = {
  network: 'mastercard';
  productName: string;
  institution: string;
  lastFour: string;
  cardholderName: string;
  validThrough: string;
};
