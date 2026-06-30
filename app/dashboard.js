import { SymbolView } from "expo-symbols";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { images } from "../constants/images";

const SCREENSHOT_SIZE = {
  width: 390,
  height: 1290,
};

const COLORS = {
  accent: "#fd761a",
  accentStrong: "#9d4300",
  alertSurface: "#ffd8c4",
  calendarSoft: "#dfe4ff",
  iconDark: "#191c1e",
  iconMuted: "#45464d",
  navySoft: "#dce5ff",
};

const symbolNames = {
  alert: { android: "error", web: "error" },
  attendance: { android: "schedule", web: "schedule" },
  birthdays: { android: "cake", web: "cake" },
  calendar: { android: "calendar_today", web: "calendar_today" },
  employees: { android: "badge", web: "badge" },
  home: { android: "home", web: "home" },
  menu: { android: "menu", web: "menu" },
  notifications: { android: "notifications", web: "notifications" },
  payroll: { android: "account_balance_wallet", web: "account_balance_wallet" },
  reports: { android: "bar_chart", web: "bar_chart" },
  salary: { android: "payments", web: "payments" },
  staff: { android: "groups", web: "groups" },
  time: { android: "checklist", web: "checklist" },
};

const urgentAlerts = [
  "9:50 Late Check-in",
  "10:50 Missed Break",
  "11:50 Overtime Warning",
];

const quickAccessItems = [
  {
    icon: "employees",
    iconBackground: COLORS.navySoft,
    key: "employees",
    label: "Employees",
  },
  {
    icon: "attendance",
    iconBackground: "#ffe0cf",
    key: "attendance",
    label: "Attendance",
  },
  {
    icon: "salary",
    iconBackground: COLORS.navySoft,
    key: "salary",
    label: "Salary",
  },
  {
    icon: "reports",
    iconBackground: "#d9dde4",
    key: "reports",
    label: "Reports",
  },
];

const birthdays = [
  {
    avatarOffset: { x: 33, y: 861 },
    date: "Oct 24",
    highlight: "Tomorrow",
    key: "marco",
    name: "Chef Marco Rossi",
    role: "Head Chef • Kitchen",
  },
  {
    avatarOffset: { x: 34, y: 959 },
    date: "Oct 27",
    highlight: "In 4 days",
    key: "sarah",
    name: "Sarah Jenkins",
    role: "Lead Server • Front House",
  },
  {
    avatarOffset: { x: 34, y: 1058 },
    date: "Oct 29",
    highlight: "In 6 days",
    key: "dave",
    name: "Dave Miller",
    role: "Mixologist • Bar",
  },
];

const bottomTabs = [
  { icon: "home", key: "home", label: "Home" },
  { icon: "staff", key: "staff", label: "Staff" },
  { icon: "time", key: "time", label: "Time" },
  { icon: "payroll", key: "payroll", label: "Payroll" },
];

function DashboardSymbol({ color = COLORS.iconDark, name, size = 22 }) {
  return (
    <SymbolView
      fallback={
        <Text className="font-inter-semibold text-body-sm text-brand-muted">
          •
        </Text>
      }
      name={symbolNames[name]}
      size={size}
      tintColor={color}
    />
  );
}

function ReferenceAvatar({ offset }) {
  return (
    <View
      className="h-10 w-10 overflow-hidden rounded-full"
      style={styles.avatarShadow}
    >
      <Image
        source={images.dashboardReference}
        style={{
          height: SCREENSHOT_SIZE.height,
          marginLeft: -offset.x,
          marginTop: -offset.y,
          width: SCREENSHOT_SIZE.width,
        }}
      />
    </View>
  );
}

function QuickAccessCard({ icon, iconBackground, label, onPress }) {
  return (
    <Pressable
      accessibilityLabel={`Open ${label}`}
      accessibilityRole="button"
      className="rounded-2xl border border-brand-border bg-brand-surface px-4 py-5 shadow-card"
      style={styles.quickAccessCard}
      onPress={onPress}
    >
      <View
        className="mb-5 h-12 w-12 items-center justify-center self-center rounded-full"
        style={{ backgroundColor: iconBackground }}
      >
        <DashboardSymbol name={icon} size={24} />
      </View>

      <Text className="text-center font-inter-semibold text-body-lg text-brand-text">
        {label}
      </Text>
    </Pressable>
  );
}

function BottomTabBar({ activeTab, insetBottom, onChangeTab }) {
  return (
    <View
      className="absolute bottom-0 left-0 right-0 rounded-t-2xl border-t border-brand-border bg-brand-surface px-4 pt-2 shadow-card"
      style={{ paddingBottom: insetBottom + 10 }}
    >
      <View
        className="mx-auto w-full flex-row items-center justify-between"
        style={styles.screenWidth}
      >
        {bottomTabs.map((tab) => {
          const isActive = activeTab === tab.key;

          return (
            <Pressable
              key={tab.key}
              accessibilityLabel={`Open ${tab.label}`}
              accessibilityRole="button"
              className={`min-h-touch items-center justify-center rounded-full px-3 py-2 ${
                isActive ? "bg-brand-accent-soft" : ""
              }`}
              style={styles.bottomTab}
              onPress={() => onChangeTab(tab.key)}
            >
              <DashboardSymbol
                color={isActive ? COLORS.accentStrong : COLORS.iconMuted}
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

export default function DashboardScreen() {
  const [activeTab, setActiveTab] = useState("home");
  const insets = useSafeAreaInsets();
  const router = useRouter();

  function handleChangeTab(nextTab) {
    if (nextTab === "staff") {
      router.push("/employee");
      return;
    }

    setActiveTab(nextTab);
  }

  function handleQuickAccess(itemKey) {
    if (itemKey === "employees") {
      router.push("/employee");
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-brand-background">
      <StatusBar style="dark" />

      <View className="flex-1 bg-brand-background">
        <ScrollView
          bounces={false}
          contentContainerStyle={{
            paddingBottom: insets.bottom + 116,
          }}
          showsVerticalScrollIndicator={false}
        >
          <View
            className="mx-auto w-full px-4 pb-6 pt-3"
            style={styles.screenWidth}
          >
            <View className="mb-5 flex-row items-center justify-between">
              <View className="flex-row items-center">
                <Pressable
                  accessibilityLabel="Open menu"
                  accessibilityRole="button"
                  className="mr-4 h-11 w-7 items-center justify-center"
                >
                  <DashboardSymbol name="menu" size={24} />
                </Pressable>

                <Text className="font-inter-bold text-[22px] text-brand-accent-strong">
                  StaffLink
                </Text>
              </View>

              <Pressable
                accessibilityLabel="Open notifications"
                accessibilityRole="button"
                className="h-10 w-10 items-center justify-center rounded-full"
                style={{ backgroundColor: "#c98a4f" }}
              >
                <View
                  className="h-7 w-7 items-center justify-center rounded-full"
                  style={styles.notificationInner}
                >
                  <DashboardSymbol name="notifications" size={20} />
                </View>
                <View
                  className="absolute h-2.5 w-2.5 rounded-full bg-brand-accent"
                  style={styles.notificationDot}
                />
              </Pressable>
            </View>

            <View
              className="mb-3 rounded-[14px] px-4 py-4"
              style={{
                backgroundColor: COLORS.alertSurface,
                borderLeftColor: COLORS.accentStrong,
                borderLeftWidth: 4,
              }}
            >
              <View className="flex-row">
                <View className="mr-4 pt-5">
                  <View className="h-6 w-6 items-center justify-center rounded-full border border-brand-accent-strong">
                    <DashboardSymbol
                      color={COLORS.accentStrong}
                      name="alert"
                      size={16}
                    />
                  </View>
                </View>

                <View className="flex-1">
                  <Text className="mb-2 font-inter-semibold text-label uppercase tracking-[0.8px] text-brand-muted">
                    Urgent Alerts
                  </Text>

                  <View className="flex-row flex-wrap gap-2">
                    {urgentAlerts.map((alert) => (
                      <View
                        key={alert}
                        className="rounded-md px-3 py-1.5"
                        style={{ backgroundColor: COLORS.accent }}
                      >
                        <Text className="font-inter-semibold text-body-sm text-brand-accent-strong">
                          {alert}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>
              </View>
            </View>

            <View className="mb-3 rounded-[18px] border border-brand-border bg-brand-surface px-4 py-4 shadow-card">
              <View className="flex-row items-center justify-between">
                <View className="flex-1 pr-4">
                  <Text className="font-inter-semibold text-label uppercase tracking-[0.8px] text-brand-muted">
                    Today&apos;s Schedule
                  </Text>
                  <Text className="mt-2 font-inter-bold text-[20px] leading-7 text-brand-text">
                    Monday, Oct 23
                  </Text>
                  <Text className="mt-1 font-inter-regular text-[14px] italic text-brand-muted">
                    Shift Change: 4:00 PM
                  </Text>
                </View>

                <View
                  className="h-12 w-12 items-center justify-center rounded-xl"
                  style={{ backgroundColor: COLORS.calendarSoft }}
                >
                  <DashboardSymbol name="calendar" size={22} />
                </View>
              </View>
            </View>

            <View className="mb-3 rounded-[18px] border border-brand-border bg-brand-surface px-4 py-4 shadow-card">
              <Text className="font-inter-semibold text-label uppercase tracking-[0.8px] text-brand-muted">
                Total Employees
              </Text>
              <Text className="mt-2 font-inter-bold text-[23px] leading-8 text-brand-text">
                42
              </Text>

              <View className="mt-2 flex-row items-center">
                <Text className="mr-1 text-[12px] text-[#22a664]">↗</Text>
                <Text className="font-inter-semibold text-body-md text-[#22a664]">
                  +3 this month
                </Text>
              </View>

              <View className="relative mt-4 overflow-hidden rounded-xl bg-brand-surface-low px-4 py-3">
                <View className="flex-row justify-between pr-20">
                  <View
                    className="rounded-xl bg-[#f0f1f4] py-2"
                    style={styles.employeeStatCard}
                  >
                    <Text className="text-center font-inter-semibold text-[11px] uppercase tracking-[0.5px] text-brand-muted">
                      On-Duty
                    </Text>
                    <Text className="mt-1 text-center font-inter-semibold text-[16px] text-brand-text">
                      18
                    </Text>
                  </View>

                  <View
                    className="rounded-xl bg-[#f0f1f4] py-2"
                    style={styles.employeeStatCard}
                  >
                    <Text className="text-center font-inter-semibold text-[11px] uppercase tracking-[0.5px] text-brand-muted">
                      Leave
                    </Text>
                    <Text className="mt-1 text-center font-inter-semibold text-[16px] text-brand-text">
                      4
                    </Text>
                  </View>
                </View>

                <View className="absolute right-3 top-1 h-8 w-8 rounded-full bg-[#dde0e5]" />
                <View className="absolute right-0 top-2 h-7 w-7 rounded-full bg-[#dde0e5]" />
                <View className="absolute bottom-0 right-0 h-5 w-12 rounded-t-full bg-[#dde0e5]" />
                <View className="absolute bottom-0 right-7 h-8 w-14 rounded-t-full bg-[#dde0e5]" />
              </View>
            </View>

            <Text className="mb-3 mt-2 font-inter-semibold text-label uppercase tracking-[0.8px] text-brand-muted">
              Quick Access
            </Text>

            <View className="mb-3 flex-row flex-wrap justify-between gap-y-3">
              {quickAccessItems.map((item) => (
                <QuickAccessCard
                  key={item.key}
                  icon={item.icon}
                  iconBackground={item.iconBackground}
                  label={item.label}
                  onPress={() => handleQuickAccess(item.key)}
                />
              ))}
            </View>

            <View className="overflow-hidden rounded-[18px] border border-brand-border bg-brand-surface shadow-card">
              <View className="flex-row items-center justify-between px-4 py-4">
                <View className="flex-row items-center">
                  <DashboardSymbol
                    color={COLORS.accentStrong}
                    name="birthdays"
                    size={20}
                  />
                  <Text className="ml-2 font-inter-semibold text-[16px] text-brand-text">
                    Upcoming Birthdays
                  </Text>
                </View>

                <View className="rounded-full bg-brand-accent-soft px-3 py-2">
                  <Text className="font-inter-semibold text-[11px] text-brand-accent-strong">
                    Next 7 Days
                  </Text>
                </View>
              </View>

              <View className="h-px bg-brand-divider" />

              {birthdays.map((person, index) => (
                <View key={person.key}>
                  <View className="flex-row items-center justify-between px-4 py-3">
                    <View className="flex-row items-center flex-1 pr-3">
                      <ReferenceAvatar offset={person.avatarOffset} />

                      <View className="ml-4 flex-1">
                        <Text className="font-inter-semibold text-[16px] text-brand-text">
                          {person.name}
                        </Text>
                        <Text className="mt-1 font-inter-regular text-[14px] text-brand-muted">
                          {person.role}
                        </Text>
                      </View>
                    </View>

                    <View className="items-end">
                      <Text
                        className={`font-inter-semibold text-[14px] ${
                          index === 0
                            ? "text-brand-accent-strong"
                            : "text-brand-muted"
                        }`}
                      >
                        {person.highlight}
                      </Text>
                      <Text className="mt-1 font-inter-regular text-[14px] text-brand-muted">
                        {person.date}
                      </Text>
                    </View>
                  </View>

                  {index < birthdays.length - 1 ? (
                    <View className="h-px bg-brand-divider" />
                  ) : null}
                </View>
              ))}

              <View className="h-px bg-brand-divider" />

              <Pressable
                accessibilityLabel="View full birthday calendar"
                accessibilityRole="button"
                className="items-center py-4"
              >
                <Text className="font-inter-regular text-[14px] text-brand-accent-strong">
                  View Full Calendar
                </Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>

        <BottomTabBar
          activeTab={activeTab}
          insetBottom={insets.bottom}
          onChangeTab={handleChangeTab}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  avatarShadow: {
    shadowColor: "#000000",
    shadowOffset: { height: 1, width: 0 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
  },
  bottomTab: {
    minWidth: 72,
  },
  employeeStatCard: {
    width: "47%",
  },
  notificationDot: {
    bottom: 9,
    right: 9,
  },
  notificationInner: {
    backgroundColor: "rgba(157, 67, 0, 0.15)",
  },
  quickAccessCard: {
    width: "48.3%",
  },
  screenWidth: {
    maxWidth: 390,
  },
});
