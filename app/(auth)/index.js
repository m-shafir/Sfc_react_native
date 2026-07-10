import { useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AuthField from "../../components/auth/AuthField";
import { useAuthStore } from "../../store/useAuthStore";

const COLORS = {
  icon: "#7c839b",
  muted: "#76777d",
};

const symbolNames = {
  help: { android: "help_outline", web: "help_outline" },
  login: { android: "arrow_right_alt", web: "arrow_right_alt" },
  venue: { android: "fork_spoon", web: "fork_spoon" },
};

function AuthSymbol({ color = COLORS.muted, name, size = 20 }) {
  return (
    <SymbolView
      fallback={
        <Text className="font-inter-semibold text-body-sm text-brand-muted">
          ?
        </Text>
      }
      name={name}
      size={size}
      tintColor={color}
    />
  );
}

export default function AuthScreen() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { login, isLoading, error, clearError } = useAuthStore();

  async function handleLogin() {
    if (!identifier.trim() || !password.trim()) return;

    const success = await login(identifier.trim(), password);
    if (success) {
      // Replace prevents users from landing back on login when using back navigation.
      router.replace("/dashboard");
    }
  }

  function handleIdentifierChange(value) {
    if (error) clearError();
    setIdentifier(value);
  }

  function handlePasswordChange(value) {
    if (error) clearError();
    setPassword(value);
  }

  return (
    <SafeAreaView className="flex-1 bg-brand-background">
      <StatusBar style="dark" />

      <View className="flex-1">
        <View className="flex-row items-center justify-between px-content pb-4 pt-2">
          <Text className="font-inter-bold text-headline-lg tracking-[-0.24px] text-brand-accent-strong">
            SFC
          </Text>

          <Pressable
            accessibilityLabel="Open login help"
            accessibilityRole="button"
            className="touch-target rounded-full border border-brand-border bg-brand-surface"
          >
            <AuthSymbol
              color={COLORS.muted}
              name={symbolNames.help}
              size={18}
            />
          </Pressable>
        </View>

        <View className="h-px bg-brand-border" />

        <View className="flex-1 justify-between px-content pb-8 pt-12">
          <View className="items-center">
            <View className="mb-7 h-16 w-16 items-center justify-center rounded-xl bg-brand-primary">
              <AuthSymbol
                color={COLORS.icon}
                name={symbolNames.venue}
                size={26}
              />
            </View>

            <Text className="type-display text-center">Welcome Back</Text>
            <Text className="mt-2 text-center font-inter-regular text-body-lg text-brand-muted">
              Manage your venue operations with ease
            </Text>

            <View className="mt-8 w-full rounded-xl border border-brand-border bg-brand-surface p-5 shadow-card">
              {/* Error Banner */}
              {error ? (
                <View className="mb-4 rounded-md bg-brand-danger-soft px-4 py-3">
                  <Text className="font-inter-regular text-body-sm text-brand-danger">
                    {error}
                  </Text>
                </View>
              ) : null}

              <AuthField
                autoCapitalize="none"
                autoCorrect={false}
                icon="person"
                keyboardType="email-address"
                label="Email or Username"
                onChangeText={handleIdentifierChange}
                placeholder="Enter your credentials"
                textContentType="username"
                value={identifier}
              />

              <View className="h-6" />

              <AuthField
                autoCapitalize="none"
                autoCorrect={false}
                icon="lock"
                label="Password"
                onChangeText={handlePasswordChange}
                onPressRightAction={() =>
                  setShowPassword((current) => !current)
                }
                placeholder="Enter your password"
                rightActionLabel={showPassword ? "Hide" : "Show"}
                rightLabel="Forgot?"
                secureTextEntry={!showPassword}
                textContentType="password"
                value={password}
              />

              <Pressable
                accessibilityLabel="Login to dashboard"
                accessibilityRole="button"
                className={`mt-6 min-h-touch flex-row items-center justify-center gap-2 rounded-md bg-brand-primary px-content py-3 shadow-card ${
                  isLoading ? "opacity-60" : ""
                }`}
                disabled={isLoading}
                onPress={handleLogin}
              >
                {isLoading ? (
                  <ActivityIndicator color="#ffffff" size="small" />
                ) : (
                  <>
                    <Text className="font-inter-semibold text-body-lg text-brand-surface">
                      Login to Dashboard
                    </Text>
                    <AuthSymbol
                      color="#ffffff"
                      name={symbolNames.login}
                      size={22}
                    />
                  </>
                )}
              </Pressable>
            </View>
          </View>

          <View className="items-center px-4 pt-1">
            <Text className="text-center font-inter-regular text-body-sm text-brand-muted">
              Admin access only.
            </Text>
            <Text className="text-center font-inter-regular text-body-sm text-brand-muted">
              Contact admin for access credentials.
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
