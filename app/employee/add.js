import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { useEmployeeStore } from "../../store/useEmployeeStore";

const iconNames = {
  back: { android: "arrow_back", web: "arrow_back" },
  calendar: { android: "calendar_today", web: "calendar_today" },
  chevronDown: { android: "keyboard_arrow_down", web: "keyboard_arrow_down" },
  email: { android: "email", web: "email" },
  more: { android: "more_vert", web: "more_vert" },
  person: { android: "person_outline", web: "person_outline" },
  photo: { android: "photo_camera", web: "photo_camera" },
  save: { android: "save", web: "save" },
  upload: { android: "cloud_upload", web: "cloud_upload" },
};

const initialFormState = {
  address: "",
  baseSalary: "",
  dateOfBirth: "",
  email: "",
  fullName: "",
  idDocument: null,
  idNumber: "",
  idType: "",
  nationality: "",
  parentsNames: "",
  phoneNumber: "",
  photo: null,
  role: "",
};

const MAX_DOCUMENT_SIZE_BYTES = 5 * 1024 * 1024;

function AddEmployeeSymbol({ color = "#191c1e", name, size = 22 }) {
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

function SectionCard({ children, title }) {
  return (
    <View className="rounded-[18px] border border-brand-border bg-brand-surface px-4 py-4 shadow-card">
      <Text className="mb-4 font-inter-semibold text-[16px] text-brand-text">
        {title}
      </Text>
      {children}
    </View>
  );
}

function FieldError({ message }) {
  if (!message) {
    return null;
  }

  return (
    <Text className="mt-1 font-inter-regular text-body-sm text-brand-danger">
      {message}
    </Text>
  );
}

function FormField({
  borderClassName,
  error,
  iconName,
  inputMode,
  keyboardType,
  label,
  maxLength,
  multiline,
  onBlur,
  onChangeText,
  onFocus,
  placeholder,
  value,
}) {
  const inputClassName = multiline
    ? "min-h-touch rounded-md border px-4 pb-4 pt-3 font-inter-regular text-body-md text-brand-text"
    : "min-h-touch rounded-md border px-4 py-3 font-inter-regular text-body-md text-brand-text";

  return (
    <View>
      <Text className="mb-2 font-inter-semibold text-body-sm text-brand-muted">
        {label}
      </Text>

      <View className="relative">
        <TextInput
          className={`${inputClassName} ${borderClassName} bg-brand-surface ${
            iconName ? "pr-12" : ""
          }`}
          inputMode={inputMode}
          keyboardType={keyboardType}
          maxLength={maxLength}
          multiline={multiline}
          onBlur={onBlur}
          onChangeText={onChangeText}
          onFocus={onFocus}
          placeholder={placeholder}
          placeholderTextColor="#76777d"
          selectionColor="#9d4300"
          style={multiline ? styles.multilineInput : styles.textInput}
          textAlignVertical={multiline ? "top" : "center"}
          value={value}
        />

        {iconName ? (
          <View
            pointerEvents="none"
            className="absolute bottom-0 right-4 top-0 items-center justify-center"
          >
            <AddEmployeeSymbol color="#191c1e" name={iconName} size={20} />
          </View>
        ) : null}
      </View>

      <FieldError message={error} />
    </View>
  );
}

function PhoneField({
  borderClassName,
  error,
  onBlur,
  onChangeText,
  onFocus,
  value,
}) {
  return (
    <View>
      <Text className="mb-2 font-inter-semibold text-body-sm text-brand-muted">
        Phone Number
      </Text>

      <View className="flex-row items-stretch">
        <View className="mr-3 min-h-touch w-[64px] items-center justify-center rounded-md border border-brand-border-strong bg-brand-surface">
          <Text className="font-inter-regular text-body-md text-brand-text">
            +91
          </Text>
        </View>

        <TextInput
          className={`min-h-touch flex-1 rounded-md border px-4 py-3 font-inter-regular text-body-md text-brand-text ${borderClassName} bg-brand-surface`}
          keyboardType="number-pad"
          maxLength={11}
          onBlur={onBlur}
          onChangeText={onChangeText}
          onFocus={onFocus}
          placeholder="98765 43210"
          placeholderTextColor="#76777d"
          selectionColor="#9d4300"
          style={styles.textInput}
          value={value}
        />
      </View>

      <FieldError message={error} />
    </View>
  );
}

function SalaryField({
  borderClassName,
  error,
  onBlur,
  onChangeText,
  onFocus,
  value,
}) {
  return (
    <View>
      <Text className="mb-2 font-inter-semibold text-body-sm text-brand-muted">
        Base Salary (Monthly)
      </Text>

      <View className="relative">
        <View
          pointerEvents="none"
          className="absolute bottom-0 left-4 top-0 items-center justify-center"
        >
          <Text className="font-inter-regular text-body-md text-brand-text">
            ₹
          </Text>
        </View>

        <TextInput
          className={`min-h-touch rounded-md border bg-brand-surface py-3 pl-10 pr-4 font-inter-regular text-body-md text-brand-text ${borderClassName}`}
          inputMode="numeric"
          keyboardType="number-pad"
          onBlur={onBlur}
          onChangeText={onChangeText}
          onFocus={onFocus}
          placeholder="25,000"
          placeholderTextColor="#76777d"
          selectionColor="#9d4300"
          style={styles.textInput}
          value={value}
        />
      </View>

      <FieldError message={error} />
    </View>
  );
}

function formatDateInput(value) {
  const digits = value.replace(/\D/g, "").slice(0, 8);

  if (digits.length <= 2) {
    return digits;
  }

  if (digits.length <= 4) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }

  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

function formatIndianCurrencyInput(value) {
  const digits = value.replace(/\D/g, "");

  if (!digits) {
    return "";
  }

  return new Intl.NumberFormat("en-IN").format(Number(digits));
}

function formatPhoneInput(value) {
  const digits = value.replace(/\D/g, "").slice(0, 10);

  if (digits.length <= 5) {
    return digits;
  }

  return `${digits.slice(0, 5)} ${digits.slice(5)}`;
}

function formatPhoneForList(value) {
  const digits = value.replace(/\D/g, "");

  if (digits.length !== 10) {
    return `+91 ${value}`.trim();
  }

  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}

function formatFileSize(size) {
  if (!size) {
    return "";
  }

  const sizeInMb = size / (1024 * 1024);

  if (sizeInMb >= 1) {
    return `${sizeInMb.toFixed(1)} MB`;
  }

  return `${Math.max(1, Math.round(size / 1024))} KB`;
}

function isValidDate(dateString) {
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(dateString)) {
    return false;
  }

  const [day, month, year] = dateString.split("/").map(Number);
  const date = new Date(year, month - 1, day);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

export default function AddEmployeeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { createEmployee, isCreating } = useEmployeeStore();

  const [apiError, setApiError] = useState(null);
  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState(null);
  const [form, setForm] = useState(initialFormState);

  function setFieldValue(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    setErrors((current) => {
      if (!current[field]) {
        return current;
      }

      return {
        ...current,
        [field]: null,
      };
    });
  }

  function getFieldBorder(field) {
    if (errors[field]) {
      return "border-brand-danger";
    }

    if (focusedField === field) {
      return "border-brand-accent";
    }

    return "border-brand-border-strong";
  }

  async function handlePickPhoto() {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        allowsEditing: true,
        aspect: [1, 1],
        mediaTypes: ["images"],
        quality: 0.8,
      });

      if (result.canceled || !result.assets?.[0]) {
        return;
      }

      const asset = result.assets[0];

      setFieldValue("photo", {
        mimeType: asset.mimeType ?? "image/jpeg",
        name: asset.fileName ?? "employee-photo.jpg",
        size: asset.fileSize ?? 0,
        uri: asset.uri,
      });
    } catch (error) {
      Alert.alert("Photo upload failed", "Please try selecting the photo again.");
    }
  }

  async function handlePickDocument() {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        base64: false,
        copyToCacheDirectory: true,
        multiple: false,
        type: ["application/pdf", "image/*"],
      });

      if (result.canceled || !result.assets?.[0]) {
        return;
      }

      const asset = result.assets[0];

      if (asset.size && asset.size > MAX_DOCUMENT_SIZE_BYTES) {
        setErrors((current) => ({
          ...current,
          idDocument: "Document size must be 5 MB or less.",
        }));
        return;
      }

      setFieldValue("idDocument", {
        mimeType: asset.mimeType ?? "application/pdf",
        name: asset.name,
        size: asset.size ?? 0,
        uri: asset.uri,
      });
    } catch (error) {
      Alert.alert(
        "Document upload failed",
        "Please try selecting the identity document again."
      );
    }
  }

  function validateForm() {
    const nextErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const salaryDigits = form.baseSalary.replace(/\D/g, "");
    const phoneDigits = form.phoneNumber.replace(/\D/g, "");

    if (!form.photo) {
      nextErrors.photo = "Employee photo is required.";
    }

    if (!form.fullName.trim()) {
      nextErrors.fullName = "Enter the employee's full name.";
    }

    if (!form.email.trim()) {
      nextErrors.email = "Enter the employee's email address.";
    } else if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!form.dateOfBirth.trim()) {
      nextErrors.dateOfBirth = "Enter the date of birth.";
    } else if (!isValidDate(form.dateOfBirth.trim())) {
      nextErrors.dateOfBirth = "Use a valid date in DD/MM/YYYY format.";
    }

    if (!form.nationality.trim()) {
      nextErrors.nationality = "Enter the employee's nationality.";
    }

    if (!form.parentsNames.trim()) {
      nextErrors.parentsNames = "Enter the parents' names.";
    }

    if (!form.idType.trim()) {
      nextErrors.idType = "Enter the ID type.";
    }

    if (!form.idNumber.trim()) {
      nextErrors.idNumber = "Enter the ID number.";
    }

    if (!form.idDocument) {
      nextErrors.idDocument = "Upload the identity document.";
    }

    if (!phoneDigits) {
      nextErrors.phoneNumber = "Enter the phone number.";
    } else if (phoneDigits.length !== 10) {
      nextErrors.phoneNumber = "Phone number must be 10 digits.";
    }

    if (!form.address.trim()) {
      nextErrors.address = "Enter the residential address.";
    }

    if (!form.role.trim()) {
      nextErrors.role = "Enter the job role.";
    }

    if (!salaryDigits) {
      nextErrors.baseSalary = "Enter the base salary.";
    } else if (Number(salaryDigits) <= 0) {
      nextErrors.baseSalary = "Base salary must be greater than zero.";
    }

    return nextErrors;
  }

  /**
   * Convert a DD/MM/YYYY string to an ISO date string.
   * Returns null if conversion fails.
   */
  function parseDateInput(value) {
    const trimmed = value.trim();
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(trimmed)) return null;

    const [day, month, year] = trimmed.split("/").map(Number);
    // Month is 0-indexed in JS Date
    const date = new Date(year, month - 1, day);

    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) {
      return null;
    }

    return date.toISOString();
  }

  async function handleSaveEmployee() {
    const nextErrors = validateForm();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setApiError(null);

    // Split fullName into firstName + lastName on the first space
    const nameParts = form.fullName.trim().split(/\s+/);
    const firstName = nameParts[0];
    // lastName is required by the backend; fall back to "." if only one name
    const lastName = nameParts.slice(1).join(" ") || ".";

    // Convert DD/MM/YYYY → ISO date
    const dateOfBirthIso = parseDateInput(form.dateOfBirth);

    // Extract numeric salary value (Indian-currency formatted string like "25,000")
    const baseSalary = Number(form.baseSalary.replace(/\D/g, ""));

    const employeeData = {
      firstName,
      lastName,
      email: form.email.trim(),
      phone: formatPhoneForList(form.phoneNumber),
      baseSalary,
      dateOfBirth: dateOfBirthIso,
      notes: JSON.stringify({
        address: form.address.trim(),
        nationality: form.nationality.trim(),
        parentsNames: form.parentsNames.trim(),
        idType: form.idType.trim(),
        idNumber: form.idNumber.trim(),
        role: form.role.trim(),
      }),
    };

    const created = await createEmployee(employeeData);

    if (created) {
      // Navigate back — the employee list will refetch on next mount
      router.back();
    } else {
      // Show API error
      const storeError = useEmployeeStore.getState().error;
      setApiError(storeError || "Failed to save employee. Please try again.");
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-brand-background">
      <StatusBar style="dark" />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        <View className="flex-1 bg-brand-background">
          <View className="border-b border-brand-border bg-brand-background">
            <View
              className="mx-auto w-full flex-row items-center justify-between px-4 py-3"
              style={styles.screenWidth}
            >
              <View className="flex-row items-center">
                <Pressable
                  accessibilityLabel="Go back"
                  accessibilityRole="button"
                  className="mr-3 h-11 w-8 items-center justify-center"
                  onPress={() => router.back()}
                >
                  <AddEmployeeSymbol name="back" size={24} />
                </Pressable>

                <Text className="font-inter-bold text-[22px] text-brand-text">
                  Add Staff
                </Text>
              </View>

              <Pressable
                accessibilityLabel="More actions"
                accessibilityRole="button"
                className="touch-target"
              >
                <AddEmployeeSymbol color="#45464d" name="more" size={22} />
              </Pressable>
            </View>
          </View>

          <ScrollView
            bounces={false}
            contentContainerStyle={{
              paddingBottom: insets.bottom + 116,
              paddingTop: 16,
            }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View className="mx-auto w-full gap-6 px-4" style={styles.screenWidth}>
              {/* File upload area is separate so the avatar action stays prominent above the form cards. */}
              <View className="rounded-[18px] border border-brand-border bg-brand-surface px-4 py-6 shadow-card">
                <Pressable
                  accessibilityLabel="Upload employee photo"
                  accessibilityRole="button"
                  className="items-center"
                  onPress={handlePickPhoto}
                >
                  <View
                    className={`h-[92px] w-[92px] items-center justify-center overflow-hidden rounded-full bg-brand-surface-low ${getFieldBorder(
                      "photo"
                    )}`}
                    style={styles.photoFrame}
                  >
                    {form.photo ? (
                      <Image
                        source={{ uri: form.photo.uri }}
                        style={styles.photoPreview}
                      />
                    ) : (
                      <AddEmployeeSymbol color="#76777d" name="person" size={34} />
                    )}
                  </View>

                  <View
                    className="absolute left-1/2 top-[58px] ml-[18px] h-10 w-10 items-center justify-center rounded-full border-2 border-brand-surface bg-brand-accent-strong"
                    style={styles.photoAction}
                  >
                    <AddEmployeeSymbol color="#ffffff" name="photo" size={18} />
                  </View>

                  <Text className="mt-4 font-inter-semibold text-body-md uppercase text-brand-accent-strong">
                    Upload Photo
                  </Text>
                </Pressable>

                <FieldError message={errors.photo} />
              </View>

              {/* Grouping fields by document section keeps the screen readable while matching the design hierarchy. */}
              <SectionCard title="Personal Information">
                <View className="gap-4">
                  <FormField
                    borderClassName={getFieldBorder("fullName")}
                    error={errors.fullName}
                    label="Full Name"
                    onBlur={() => setFocusedField(null)}
                    onChangeText={(value) => setFieldValue("fullName", value)}
                    onFocus={() => setFocusedField("fullName")}
                    placeholder="John Doe"
                    value={form.fullName}
                  />

                  <View className="flex-row gap-3">
                    <View className="flex-1">
                      <FormField
                        borderClassName={getFieldBorder("dateOfBirth")}
                        error={errors.dateOfBirth}
                        iconName="calendar"
                        inputMode="numeric"
                        keyboardType="number-pad"
                        label="Date of Birth"
                        maxLength={10}
                        onBlur={() => setFocusedField(null)}
                        onChangeText={(value) =>
                          setFieldValue("dateOfBirth", formatDateInput(value))
                        }
                        onFocus={() => setFocusedField("dateOfBirth")}
                        placeholder="DD/MM/YYYY"
                        value={form.dateOfBirth}
                      />
                    </View>

                    <View className="flex-1">
                      <FormField
                        borderClassName={getFieldBorder("nationality")}
                        error={errors.nationality}
                        label="Nationality"
                        onBlur={() => setFocusedField(null)}
                        onChangeText={(value) => setFieldValue("nationality", value)}
                        onFocus={() => setFocusedField("nationality")}
                        placeholder="Indian"
                        value={form.nationality}
                      />
                    </View>
                  </View>

                  <FormField
                    borderClassName={getFieldBorder("parentsNames")}
                    error={errors.parentsNames}
                    label="Parents' Names"
                    onBlur={() => setFocusedField(null)}
                    onChangeText={(value) => setFieldValue("parentsNames", value)}
                    onFocus={() => setFocusedField("parentsNames")}
                    placeholder="Father's / Mother's Name"
                    value={form.parentsNames}
                  />
                </View>
              </SectionCard>

              <SectionCard title="Identification">
                <View className="gap-4">
                  <View>
                    <Text className="mb-2 font-inter-semibold text-body-sm text-brand-muted">
                      ID Type
                    </Text>

                    <View className="relative">
                      <TextInput
                        className={`min-h-touch rounded-md border bg-brand-surface px-4 py-3 pr-12 font-inter-regular text-body-md text-brand-text ${getFieldBorder(
                          "idType"
                        )}`}
                        onBlur={() => setFocusedField(null)}
                        onChangeText={(value) => setFieldValue("idType", value)}
                        onFocus={() => setFocusedField("idType")}
                        placeholder="Aadhar Card"
                        placeholderTextColor="#76777d"
                        selectionColor="#9d4300"
                        style={styles.textInput}
                        value={form.idType}
                      />

                      <View
                        pointerEvents="none"
                        className="absolute bottom-0 right-4 top-0 items-center justify-center"
                      >
                        <AddEmployeeSymbol
                          color="#76777d"
                          name="chevronDown"
                          size={20}
                        />
                      </View>
                    </View>

                    <FieldError message={errors.idType} />
                  </View>

                  <FormField
                    borderClassName={getFieldBorder("idNumber")}
                    error={errors.idNumber}
                    label="ID Number"
                    onBlur={() => setFocusedField(null)}
                    onChangeText={(value) =>
                      setFieldValue("idNumber", value.toUpperCase())
                    }
                    onFocus={() => setFocusedField("idNumber")}
                    placeholder="XXXX-XXXX-XXXX"
                    value={form.idNumber}
                  />

                  <View>
                    <Text className="mb-2 font-inter-semibold text-body-sm text-brand-muted">
                      Identity Document Upload
                    </Text>

                    <Pressable
                      accessibilityLabel="Upload identity document"
                      accessibilityRole="button"
                      className={`rounded-md bg-brand-surface px-4 py-6 ${
                        errors.idDocument
                          ? "border-brand-danger"
                          : "border-brand-border"
                      }`}
                      onPress={handlePickDocument}
                      style={styles.uploadBox}
                    >
                      <AddEmployeeSymbol
                        color="#9d4300"
                        name="upload"
                        size={28}
                      />

                      <Text className="mt-4 font-inter-regular text-body-lg text-brand-text">
                        {form.idDocument
                          ? form.idDocument.name
                          : "Click to upload or drag & drop"}
                      </Text>

                      <Text className="mt-1 font-inter-regular text-body-sm text-brand-muted">
                        {form.idDocument
                          ? `${form.idDocument.mimeType ?? "Document"} ${
                              formatFileSize(form.idDocument.size)
                            }`.trim()
                          : "PDF, JPG, PNG (Max 5MB)"}
                      </Text>
                    </Pressable>

                    <FieldError message={errors.idDocument} />
                  </View>
                </View>
              </SectionCard>

              <SectionCard title="Contact Details">
                <View className="gap-4">
                  <FormField
                    borderClassName={getFieldBorder("email")}
                    error={errors.email}
                    iconName="email"
                    inputMode="email"
                    keyboardType="email-address"
                    label="Email Address"
                    onBlur={() => setFocusedField(null)}
                    onChangeText={(value) => setFieldValue("email", value)}
                    onFocus={() => setFocusedField("email")}
                    placeholder="john@restaurant.com"
                    value={form.email}
                  />

                  <PhoneField
                    borderClassName={getFieldBorder("phoneNumber")}
                    error={errors.phoneNumber}
                    onBlur={() => setFocusedField(null)}
                    onChangeText={(value) =>
                      setFieldValue("phoneNumber", formatPhoneInput(value))
                    }
                    onFocus={() => setFocusedField("phoneNumber")}
                    value={form.phoneNumber}
                  />

                  <FormField
                    borderClassName={getFieldBorder("address")}
                    error={errors.address}
                    label="Residential Address"
                    multiline
                    onBlur={() => setFocusedField(null)}
                    onChangeText={(value) => setFieldValue("address", value)}
                    onFocus={() => setFocusedField("address")}
                    placeholder="Building, Street, Area, City, Pin Code"
                    value={form.address}
                  />
                </View>
              </SectionCard>

              <SectionCard title="Job Profile">
                <View className="gap-4">
                  <View>
                    <Text className="mb-2 font-inter-semibold text-body-sm text-brand-muted">
                      Role
                    </Text>

                    <View className="relative">
                      <TextInput
                        className={`min-h-touch rounded-md border bg-brand-surface px-4 py-3 pr-12 font-inter-regular text-body-md text-brand-text ${getFieldBorder(
                          "role"
                        )}`}
                        onBlur={() => setFocusedField(null)}
                        onChangeText={(value) => setFieldValue("role", value)}
                        onFocus={() => setFocusedField("role")}
                        placeholder="Manager"
                        placeholderTextColor="#76777d"
                        selectionColor="#9d4300"
                        style={styles.textInput}
                        value={form.role}
                      />

                      <View
                        pointerEvents="none"
                        className="absolute bottom-0 right-4 top-0 items-center justify-center"
                      >
                        <AddEmployeeSymbol
                          color="#76777d"
                          name="chevronDown"
                          size={20}
                        />
                      </View>
                    </View>

                    <FieldError message={errors.role} />
                  </View>

                  <SalaryField
                    borderClassName={getFieldBorder("baseSalary")}
                    error={errors.baseSalary}
                    onBlur={() => setFocusedField(null)}
                    onChangeText={(value) =>
                      setFieldValue("baseSalary", formatIndianCurrencyInput(value))
                    }
                    onFocus={() => setFocusedField("baseSalary")}
                    value={form.baseSalary}
                  />
                </View>
              </SectionCard>
            </View>
          </ScrollView>

          <View
            className="absolute bottom-0 left-0 right-0 border-t border-brand-border bg-brand-background px-4 pb-4 pt-3"
            style={{ paddingBottom: insets.bottom + 12 }}
          >
            <View className="mx-auto w-full" style={styles.screenWidth}>
              {/* API Error Banner */}
              {apiError ? (
                <View className="mb-3 rounded-md bg-brand-danger-soft px-4 py-3">
                  <Text className="font-inter-regular text-body-sm text-brand-danger">
                    {apiError}
                  </Text>
                </View>
              ) : null}

              <Pressable
                accessibilityLabel="Save employee"
                accessibilityRole="button"
                className={`min-h-touch flex-row items-center justify-center rounded-[14px] bg-brand-accent-strong px-4 py-4 ${
                  isCreating ? "opacity-70" : ""
                }`}
                disabled={isCreating}
                onPress={handleSaveEmployee}
                style={styles.saveButton}
              >
                {isCreating ? (
                  <ActivityIndicator color="#ffffff" size="small" />
                ) : (
                  <>
                    <AddEmployeeSymbol color="#ffffff" name="save" size={18} />
                    <Text className="ml-2 font-inter-semibold text-body-lg text-brand-surface">
                      Save Employee
                    </Text>
                  </>
                )}
              </Pressable>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  multilineInput: {
    minHeight: 96,
  },
  photoAction: {
    shadowColor: "#9d4300",
    shadowOffset: { height: 6, width: 0 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
  },
  photoFrame: {
    borderStyle: "dashed",
    borderWidth: 2,
  },
  photoPreview: {
    height: 92,
    width: 92,
  },
  saveButton: {
    shadowColor: "#9d4300",
    shadowOffset: { height: 8, width: 0 },
    shadowOpacity: 0.22,
    shadowRadius: 12,
  },
  screenWidth: {
    maxWidth: 390,
  },
  textInput: {
    lineHeight: 20,
  },
  uploadBox: {
    alignItems: "center",
    borderStyle: "dashed",
    borderWidth: 1.5,
    justifyContent: "center",
    minHeight: 134,
  },
});
