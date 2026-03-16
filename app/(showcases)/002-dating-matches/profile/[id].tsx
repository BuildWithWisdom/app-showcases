import { useLocalSearchParams } from 'expo-router';
import ProfileDetailScreen from '../../../../src/showcases/002-dating-matches/screens/ProfileDetailScreen';

export default function ProfileRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ProfileDetailScreen matchId={id} />;
}
