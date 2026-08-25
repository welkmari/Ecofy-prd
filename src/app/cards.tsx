import { useRouter } from 'expo-router';

import { CardsScreen } from '@/features/cards';

export default function CardsRoute() {
  const router = useRouter();
  return <CardsScreen onBack={() => router.back()} />;
}
