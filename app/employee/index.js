import { useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import EmployeeCard from "../../components/employee/EmployeeCard";
import { useEmployeeStore } from "../../store/useEmployeeStore";

const iconNames = {
  addStaff: { android: "group_add", web: "group_add" },
  bell: { android: "notifications_none", web: "notifications_none" },
  chevronDown: { android: "keyboard_arrow_down", web: "keyboard_arrow_down" },
  home: { android: "grid_view", web: "grid_view" },
  menu: { android: "menu", web: "menu" },
  payroll: {
    android: "account_balance_wallet",
    web: "account_balance_wallet",
  },
  staff: { android: "groups", web: "groups" },
  time: { android: "event_note", web: "event_note" },
};

const bottomTabs = [
  { icon: "home", key: "home", label: "Home", route: "/dashboard" },
  { icon: "staff", key: "staff", label: "Staff" },
  { icon: "time", key: "time", label: "Time" },
  { icon: "payroll", key: "payroll", label: "Payroll" },
];

const COLORS = {
  accentStrong: "#9d4300",
  iconMuted: "#45464d",
};

function EmployeePageSymbol({ color = "#191c1e", name, size = 22 }) {
  return (
    <SymbolView
      fallback={
        <Text className="font-inter-semibold text-body-sm text-brand-muted">
          •
        </Text>
      }
      name={iconNames[name]}
      size={size}
      tintColor={color}
    />
  );
}

function BottomTabBar({ insetBottom, onPressTab }) {
  return (
    <View
      className="absolute bottom-0 left-0 right-0 rounded-t-[22px] border-t border-brand-border bg-brand-surface px-4 pt-3"
      style={[styles.bottomTabBar, { paddingBottom: insetBottom + 10 }]}
    >
      <View
        className="mx-auto w-full flex-row items-center justify-between"
        style={styles.screenWidth}
      >
        {bottomTabs.map((tab) => {
          const isActive = tab.key === "staff";

          return (
            <Pressable
              key={tab.key}
              accessibilityLabel={`Open ${tab.label}`}
              accessibilityRole="button"
              className={`min-h-touch items-center justify-center rounded-full px-3 py-2 ${
                isActive ? "bg-brand-accent-soft" : ""
              }`}
              style={styles.bottomTab}
              onPress={() => onPressTab(tab)}
            >
              <EmployeePageSymbol
                color={isActive ? "#9d4300" : "#45464d"}
                name={tab.icon}
                size={22}
              />
              <Text
                className={`mt-1 font-inter-semibold text-body-sm ${
                  isActive ? "text-brand-accent-strong" : "text-brand-muted"
                }`}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function LoadingState() {
  return (
    <SafeAreaView className="flex-1 bg-brand-background">
      <StatusBar style="dark" />
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color={COLORS.accentStrong} />
        <Text className="mt-4 font-inter-regular text-body-md text-brand-muted">
          Loading employees...
        </Text>
      </View>
    </SafeAreaView>
  );
}

function ErrorState({ error, onRetry }) {
  return (
    <SafeAreaView className="flex-1 bg-brand-background">
      <StatusBar style="dark" />
      <View className="flex-1 items-center justify-center px-8">
        <View className="mb-4 h-14 w-14 items-center justify-center rounded-full bg-brand-danger-soft">
          <EmployeePageSymbol
            color={COLORS.accentStrong}
            name="staff"
            size={28}
          />
        </View>
        <Text className="mb-2 text-center font-inter-semibold text-body-lg text-brand-text">
          Unable to Load Employees
        </Text>
        <Text className="mb-6 text-center font-inter-regular text-body-md text-brand-muted">
          {error}
        </Text>
        <Pressable
          accessibilityLabel="Retry loading employees"
          accessibilityRole="button"
          className="min-h-touch items-center justify-center rounded-[14px] bg-brand-accent-strong px-8 py-3 shadow-card"
          onPress={onRetry}
        >
          <Text className="font-inter-semibold text-body-md text-brand-surface">
            Retry
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

function EmptyState() {
  return (
    <View className="px-4 py-16">
      <View className="mb-4 items-center">
        <View className="h-16 w-16 items-center justify-center rounded-full bg-brand-surface-low">
          <EmployeePageSymbol
            color="#76777d"
            name="staff"
            size={30}
          />
        </View>
      </View>
      <Text className="mb-2 text-center font-inter-semibold text-body-lg text-brand-text">
        No Employees Yet
      </Text>
      <Text className="text-center font-inter-regular text-body-md text-brand-muted">
        Add your first staff member to get started.
      </Text>
    </View>
  );
}

export default function EmployeeScreen() {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { employees, isLoading, error, fetchEmployees } = useEmployeeStore();

  useEffect(() => {
    fetchEmployees();
  }, []);

  async function handleRefresh() {
    setIsRefreshing(true);
    await fetchEmployees();
    setIsRefreshing(false);
  }

  function handleTabPress(tab) {
    if (tab.route) {
      router.replace(tab.route);
    }
  }

  // ── Initial loading (no data yet) ──
  if (isLoading && employees.length === 0) {
    return <LoadingState />;
  }

  // ── Error with no cached data ──
  if (error && employees.length === 0) {
    return <ErrorState error={error} onRetry={fetchEmployees} />;
  }

  return (
    <SafeAreaView className="flex-1 bg-brand-background">
      <StatusBar style="dark" />

      <View className="flex-1 bg-brand-background">
        <View
          className="mx-auto w-full px-4 pb-4 pt-2"
          style={styles.screenWidth}
        >
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <Pressable
                accessibilityLabel="Open menu"
                accessibilityRole="button"
                className="mr-3 h-11 w-8 items-center justify-center"
              >
                <EmployeePageSymbol name="menu" size={24} />
              </Pressable>

              <Text className="font-inter-bold text-[22px] text-brand-accent-strong">
                StaffLink
              </Text>
            </View>

            <Pressable
              accessibilityLabel="Open notifications"
              accessibilityRole="button"
              className="touch-target rounded-full"
            >
              <EmployeePageSymbol color="#45464d" name="bell" size={22} />
            </Pressable>
          </View>
        </View>

        <View className="h-px bg-brand-border" />

        <ScrollView
          bounces={false}
          contentContainerStyle={{
            paddingBottom: insets.bottom + 170,
            paddingTop: 18,
          }}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={handleRefresh}
              tintColor={COLORS.accentStrong}
              colors={[COLORS.accentStrong]}
            />
          }
          showsVerticalScrollIndicator={false}
        >
          <View className="mx-auto w-full px-4" style={styles.screenWidth}>
            <View className="mb-7 flex-row items-center justify-between">
              <Pressable
                accessibilityLabel="Filter staff list"
                accessibilityRole="button"
                className="min-h-touch flex-row items-center rounded-[12px] border border-brand-border-strong bg-brand-surface px-4"
                style={styles.filterButton}
              >
                <Text className="font-inter-semibold text-body-md text-brand-muted">
                  All Staff
                </Text>
                <View className="ml-2">
                  <EmployeePageSymbol
                    color="#45464d"
                    name="chevronDown"
                    size={18}
                  />
                </View>
              </Pressable>

              <Pressable
                accessibilityLabel="Add staff"
                accessibilityRole="button"
                className="min-h-touch items-center justify-center rounded-[12px] bg-brand-accent-strong px-5 shadow-card"
                style={styles.addStaffButton}
                onPress={() => router.push("/employee/add")}
              >
                <Text className="font-inter-semibold text-body-md text-brand-surface">
                  Add Staff
                </Text>
              </Pressable>
            </View>

            {employees.length > 0 ? (
              <View className="gap-3">
                {employees.map((employee) => (
                  <EmployeeCard
                    key={employee._id || employee.id}
                    employee={employee}
                  />
                ))}
              </View>
            ) : (
              <EmptyState />
            )}

            {/* Error banner if there are cached employees but refresh failed */}
            {error && employees.length > 0 ? (
              <View className="mt-4 rounded-md bg-brand-danger-soft px-4 py-3">
                <Text className="font-inter-regular text-body-sm text-brand-danger">
                  {error}
                </Text>
              </View>
            ) : null}
          </View>
        </ScrollView>

        <Pressable
          accessibilityLabel="Add new employee"
          accessibilityRole="button"
          className="absolute items-center justify-center rounded-[14px] bg-brand-accent-strong"
          style={[
            styles.floatingActionButton,
            { bottom: insets.bottom + 86, right: 24 },
          ]}
          onPress={() => router.push("/employee/add")}
        >
          <EmployeePageSymbol color="#ffffff" name="addStaff" size={24} />
        </Pressable>

        <BottomTabBar insetBottom={insets.bottom} onPressTab={handleTabPress} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  addStaffButton: {
    minWidth: 120,
  },
  bottomTab: {
    minWidth: 72,
  },
  bottomTabBar: {
    shadowColor: "#0f172a",
    shadowOffset: { height: -2, width: 0 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  filterButton: {
    minWidth: 104,
  },
  floatingActionButton: {
    height: 56,
    shadowColor: "#9d4300",
    shadowOffset: { height: 8, width: 0 },
    shadowOpacity: 0.28,
    shadowRadius: 12,
    width: 56,
  },
  screenWidth: {
    maxWidth: 390,
  },
});
