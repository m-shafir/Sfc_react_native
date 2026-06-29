import { StatusBar } from 'expo-status-bar';
import { Pressable, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View className="screen-shell">
      <StatusBar style="dark" />
      <View className="content-stack">
        <View className="section-stack">
          <Text className="type-label">Culinary Operations System</Text>
          <Text className="type-display">NativeWind global classes</Text>
          <Text className="type-body-md">
            Shared layout, typography, surface, and action classes now follow the
            restaurant admin design system.
          </Text>
        </View>

        <View className="panel-card">
          <View className="list-row">
            <View className="flex-1 gap-1">
              <Text className="type-headline-sm">Dinner shift roster</Text>
              <Text className="type-body-sm">12 employees scheduled for June 29</Text>
            </View>
            <View className="status-pill-active">
              <Text className="status-text-active">On Track</Text>
            </View>
          </View>

          <View className="my-gutter divider-subtle" />

          <View className="list-row">
            <View className="gap-1">
              <Text className="type-body-sm">Attendance submitted</Text>
              <Text className="type-data">09 / 12</Text>
            </View>

            <View className="items-end gap-1">
              <Text className="type-body-sm">Reminder queue</Text>
              <Text className="type-data text-brand-accent-strong">03 pending</Text>
            </View>
          </View>
        </View>

        <View className="section-stack">
          <Text className="type-label">Quick Actions</Text>

          <Pressable className="btn-accent">
            <Text className="btn-label-on-dark">Add Employee</Text>
          </Pressable>

          <Pressable className="btn-secondary">
            <Text className="btn-label-on-light">Review Attendance</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
