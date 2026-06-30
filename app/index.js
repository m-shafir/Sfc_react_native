import { Redirect } from "expo-router";

export default function IndexScreen() {
  // Keep the app entry focused on launch behavior: open auth first.
  return <Redirect href="/(auth)" />;
}
