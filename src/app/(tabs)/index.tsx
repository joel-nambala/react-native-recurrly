import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function App() {
  return (
    <View className="flex justify-center  h-screen items-center bg-background">
      <Text className="text-success">Welcome to nativewind</Text>
      <Link
        href="/onboading"
        className="mt-4 rounded-md bg-primary text-white p-4"
      >
        Go to Onboading
      </Link>
      <Link
        href="/(auth)/sign-in"
        className="mt-4 rounded-md bg-primary text-white p-4"
      >
        Go to Sign In
      </Link>
      <Link
        href="/(auth)/sign-up"
        className="mt-4 rounded-md bg-primary text-white p-4"
      >
        Go to Sign Up
      </Link>

      <Link href="/(tabs)/subscriptions/spotify">Spotify subcsriptions</Link>

      <Link
        href={{ pathname: "/subscriptions/[id]", params: { id: "claude" } }}
      >
        Claude Max Subscription
      </Link>
    </View>
  );
}
