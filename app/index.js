import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-slate-50 px-6">
      <Text className="mb-3 text-3xl font-bold text-slate-900">
        NativeWind is ready.
      </Text>
      <Text className="text-center text-base leading-6 text-slate-600">
        Add files inside the app folder to create new screens.
      </Text>
      <StatusBar style="dark" />
    </View>
  );
}
