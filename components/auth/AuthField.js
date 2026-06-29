import { SymbolView } from 'expo-symbols';
import { Pressable, Text, TextInput, View } from 'react-native';

const fieldSymbols = {
  lock: { android: 'lock_outline', web: 'lock_outline' },
  person: { android: 'person_outline', web: 'person_outline' },
  visibility: { android: 'visibility', web: 'visibility' },
  'visibility-off': { android: 'visibility_off', web: 'visibility_off' },
};

const FIELD_COLORS = {
  accent: '#9d4300',
  muted: '#76777d',
};

function FieldSymbol({ color = FIELD_COLORS.muted, name, size = 20 }) {
  return (
    <SymbolView
      fallback={<Text className="font-inter-semibold text-body-sm text-brand-muted">?</Text>}
      name={fieldSymbols[name]}
      size={size}
      tintColor={color}
    />
  );
}

export default function AuthField({
  autoCapitalize,
  autoCorrect,
  icon,
  keyboardType,
  label,
  onChangeText,
  onPressRightAction,
  placeholder,
  rightActionLabel,
  rightLabel,
  secureTextEntry,
  textContentType,
  value,
}) {
  return (
    <View>
      <View className="mb-2 flex-row items-center justify-between">
        <Text className="font-inter-semibold text-label uppercase text-brand-muted">{label}</Text>

        {rightLabel ? (
          <Text className="px-1 py-1 font-inter-semibold text-label uppercase text-brand-accent-strong">
            {rightLabel}
          </Text>
        ) : null}
      </View>

      <View className="min-h-touch flex-row items-center rounded-md border border-brand-border-strong bg-brand-surface px-3">
        <FieldSymbol name={icon} />

        <TextInput
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect}
          className="flex-1 px-2 py-3 font-inter-regular text-body-md text-brand-text"
          keyboardType={keyboardType}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={FIELD_COLORS.muted}
          secureTextEntry={secureTextEntry}
          selectionColor={FIELD_COLORS.accent}
          textContentType={textContentType}
          value={value}
        />

        {rightActionLabel ? (
          <Pressable
            accessibilityLabel={rightActionLabel}
            accessibilityRole="button"
            className="touch-target rounded-full"
            onPress={onPressRightAction}>
            <FieldSymbol name={secureTextEntry ? 'visibility' : 'visibility-off'} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}
