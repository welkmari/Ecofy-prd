import { useRouter } from 'expo-router';

import { ProfileScreen } from '@/features/profile';

export default function ProfileRoute() {
  const router = useRouter();
  return <ProfileScreen onOpenCards={() => router.push('/cards')} />;
}
