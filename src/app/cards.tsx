import { useRouter } from 'expo-router';

import { CardsScreen } from '@/features/cards';

export default function CardsRoute() {
  const router = useRouter();
  const handleBack = () => router.canGoBack() ? router.back() : router.replace('/');
  return <CardsScreen onBack={handleBack} />;
}
