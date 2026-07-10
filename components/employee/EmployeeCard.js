import { SymbolView } from "expo-symbols";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import { images } from "../../constants/images";

const iconNames = {
  call: { android: "call", web: "call" },
  more: { android: "more_vert", web: "more_vert" },
};

const statusStyles = {
  active: {
    pill: "bg-brand-accent-soft",
    text: "text-brand-accent-strong",
  },
  inactive: {
    pill: "bg-status-inactive-soft",
    text: "text-status-inactive",
  },
};

/**
 * Derive a display name from an employee record that could come from the API
 * (firstName + lastName) or from local creation (name).
 */
function getEmployeeName(employee) {
  if (employee.name) return employee.name;
  if (employee.firstName || employee.lastName) {
    return `${employee.firstName || ""} ${employee.lastName || ""}`.trim();
  }
  return "Employee Name";
}

/**
 * Derive a role label from the employee record.
 * API returns `role` as an object `{ _id, name }`, local records may use a string.
 */
function getEmployeeRole(employee) {
  if (!employee.role) return "Role / Department";
  if (typeof employee.role === "string") return employee.role;
  if (employee.role.name) return employee.role.name;
  return "Role / Department";
}

/**
 * Derive the photo source from the employee record.
 * API returns `photoUrl` (string), local records use `avatarSource` (image source obj).
 */
function getPhotoSource(employee) {
  if (employee.avatarSource) return employee.avatarSource;
  if (employee.photoUrl) return { uri: employee.photoUrl };
  return images.employeePlaceholder;
}

function EmployeeCardSymbol({ color = "#45464d", name, size = 18 }) {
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

export default function EmployeeCard({ employee, onPressMore }) {
  const isInactive = employee.status === "inactive";
  const statusConfig = isInactive ? statusStyles.inactive : statusStyles.active;
  const statusLabel = isInactive ? "Inactive" : "Active";

  return (
    <View
      className={`rounded-[18px] border border-brand-border px-4 py-4 shadow-card ${
        isInactive ? "bg-brand-surface-low" : "bg-brand-surface"
      }`}
      style={isInactive ? styles.inactiveCard : null}
    >
      <View className="flex-row items-center">
        <View
          className="mr-4 h-[52px] w-[52px] items-center justify-center overflow-hidden rounded-full bg-brand-surface-low"
          style={styles.avatarFrame}
        >
          <Image
            accessibilityIgnoresInvertColors
            source={getPhotoSource(employee)}
            style={isInactive ? styles.avatarMuted : styles.avatar}
          />
        </View>

        <View className="flex-1 pr-3">
          <Text
            className={`font-inter-semibold text-headline-sm ${
              isInactive ? "text-brand-muted" : "text-brand-text"
            }`}
            numberOfLines={1}
          >
            {getEmployeeName(employee)}
          </Text>

          <Text
            className={`mt-0.5 font-inter-regular text-body-md ${
              isInactive ? "text-status-inactive" : "text-brand-muted"
            }`}
            numberOfLines={1}
          >
            {getEmployeeRole(employee)}
          </Text>

          <View className="mt-1.5 flex-row items-center">
            <EmployeeCardSymbol
              color={isInactive ? "#64748b" : "#45464d"}
              name="call"
              size={14}
            />
            <Text
              className={`ml-1.5 font-mono-medium text-data ${
                isInactive ? "text-status-inactive" : "text-brand-muted"
              }`}
              numberOfLines={1}
            >
              {employee.phone || "Phone number"}
            </Text>
          </View>
        </View>

        <View className="items-end justify-between self-stretch">
          <View className={`rounded-full px-3 py-1 ${statusConfig.pill}`}>
            <Text
              className={`font-inter-semibold text-label uppercase ${statusConfig.text}`}
            >
              {statusLabel}
            </Text>
          </View>

          <Pressable
            accessibilityLabel="Open employee actions"
            accessibilityRole="button"
            className="touch-target items-center justify-center"
            hitSlop={8}
            onPress={onPressMore}
          >
            <EmployeeCardSymbol
              color={isInactive ? "#94a3b8" : "#b8bbc2"}
              name="more"
              size={18}
            />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    height: 52,
    width: 52,
  },
  avatarFrame: {
    borderColor: "#efe6dd",
    borderWidth: 1,
  },
  avatarMuted: {
    height: 52,
    opacity: 0.45,
    width: 52,
  },
  inactiveCard: {
    shadowOpacity: 0.03,
  },
});
