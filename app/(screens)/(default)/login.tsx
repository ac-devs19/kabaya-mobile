import AppLogo from "@/components/app-logo";
import Button from "@/components/button";
import { Button as IconButton } from "@/components/ui/button";
import Input from "@/components/input";
import { Text } from "@/components/ui/text";
import { TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { z } from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/hooks/useAuth";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { FingerprintPattern, ScanFace } from "lucide-react-native";
import * as LocalAuthentication from "expo-local-authentication";
import { useAppColors } from "@/lib/theme";
import { useLoader } from "@/hooks/useLoader";
import { Icon } from "@/components/ui/icon";
import { useEffect, useState } from "react";

export default function Login() {
  const { user, login, logout } = useAuth();
  const { primary } = useAppColors();
  const [biometricAvailable, setBiometricAvailable] = useState(false);
  const [biometricType, setBiometricType] = useState<string | null>(null);
  const setLoader = useLoader((state) => state.setLoader);

  useEffect(() => {
    const checkBiometric = async () => {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      const types =
        await LocalAuthentication.supportedAuthenticationTypesAsync();

      if (hasHardware && isEnrolled) {
        if (
          types.includes(
            LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION,
          )
        ) {
          setBiometricType("face");
        } else if (
          types.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)
        ) {
          setBiometricType("fingerprint");
        }
        setBiometricAvailable(true);
      }
    };

    checkBiometric();
  }, []);

  const formatMobile = (num: string | undefined) => {
    if (!num) return "";
    return num.replace(/(\d{3})(\d{3})(\d{4})/, "$1 $2 $3");
  };

  const formSchema = z.object({
    password: z.string().nonempty("The password field is required."),
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setLoader(true);
    await login(data);
    setLoader(false);
  };

  const handleBiometricLogin = async () => {
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage:
        biometricType === "face"
          ? "Login with Face ID"
          : "Login with Fingerprint",
    });

    if (result.success) {
      setLoader(true);
      await login({ useBiometric: true });
      setLoader(false);
    }
  };

  const handleLogout = async () => {
    setLoader(true);
    await logout();
    setLoader(false);
  };

  return (
    <KeyboardAwareScrollView
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{
        flexGrow: 1,
      }}
    >
      <SafeAreaView className="flex-1 p-6 gap-12">
        <View className="flex-1 items-center justify-center gap-12">
          <AppLogo className="w-48 h-20" />
          <View className="w-full gap-6">
            <View className="items-center gap-2">
              <Text className="font-quicksand-bold text-2xl">
                +63 {formatMobile(user?.mobile_number)}
              </Text>
              <Text className="font-quicksand-semibold text-lg">
                {user?.first_name} {user?.last_name}
              </Text>
            </View>
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  onChangeText={onChange}
                  onBlur={onBlur}
                  value={value}
                  error={errors.password?.message}
                  label="Password"
                  placeholder="Your password"
                  secureTextEntry
                />
              )}
            />
          </View>
        </View>
        <View className="gap-4">
          {user?.user_session.is_biometric === 1 && biometricAvailable && (
            <View className="items-center">
              <IconButton
                onPress={handleBiometricLogin}
                size="icon"
                variant="secondary"
                className="size-14 rounded-2xl"
              >
                <Icon
                  as={biometricType === "face" ? ScanFace : FingerprintPattern}
                  strokeWidth={1.5}
                  size={30}
                  color={primary}
                />
              </IconButton>
            </View>
          )}
          <View className="items-center">
            <View className="items-center flex-row gap-2">
              <Text className="font-quicksand-semibold text-sm">Not you?</Text>
              <TouchableOpacity activeOpacity={0.7} onPress={handleLogout}>
                <Text className="font-quicksand-semibold text-primary text-sm">
                  Switch account
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <Button onPress={handleSubmit(onSubmit)} label="Continue" />
        </View>
      </SafeAreaView>
    </KeyboardAwareScrollView>
  );
}
