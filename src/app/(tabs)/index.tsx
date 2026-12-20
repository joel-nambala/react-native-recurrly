import '@/global.css';
import { Link } from 'expo-router';
import { Text, View } from 'react-native';

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-success">
        Welcome to Nativewind!
      </Text>
      <Link
        href="/onboading"
        className="mt-4 rounded-md bg-primary text-white p-4"
      >
        Go to onboading
      </Link>
      <Link
        href="/(auth)/sign-in"
        className="mt-4 rounded-md bg-primary text-white p-4"
      >
        Go to Sign in
      </Link>
      <Link
        href="/(auth)/sign-up"
        className="mt-4 rounded-md bg-primary text-white p-4"
      >
        Go to Sign Up
      </Link>

      <Link href="/subscriptions/spotify">Spotify subscription</Link>
      <Link
        href={{ pathname: '/subscriptions/[id]', params: { id: 'claude' } }}
      >
        Claude max subscriptions
      </Link>
    </View>
  );
}
