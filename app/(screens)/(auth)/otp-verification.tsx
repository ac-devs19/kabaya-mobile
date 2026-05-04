import Button from "@/components/button";
import Input from "@/components/input";
import { Text } from "@/components/ui/text";
import { useAuth } from "@/hooks/useAuth";
import { TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { z } from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";

export default function Otp() {
  const { mobile_number, verifyOtp, resendOtp } = useAuth();

  const formatMobile = (num: string | undefined) => {
    if (!num) return "";
    return num.replace(/(\d{3})(\d{3})(\d{4})/, "$1 $2 $3");
  };

  const formSchema = z.object({
    otp: z
      .string()
      .nonempty("The otp field is required.")
      .regex(/^[0-9]+$/, "The otp must be numeric.")
      .length(6, "The otp must be exactly 6 digits."),
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      otp: "",
    },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    verifyOtp(data);
  };

  return (
    <KeyboardAwareScrollView
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{
        flexGrow: 1,
      }}
    >
      <SafeAreaView className="flex-1 px-6 pb-6 gap-12">
        <View className="gap-1">
          <Text className="font-quicksand-bold text-2xl">Enter the OTP</Text>
          <Text className="text-sm text-muted-foreground font-quicksand-medium">
            Please enter the one-time PIN (OTP) sent to{" "}
            <Text className="text-sm font-quicksand-semibold">
              +63 {formatMobile(mobile_number)}
            </Text>
          </Text>
        </View>
        <View className="flex-1 gap-4">
          <Controller
            control={control}
            name="otp"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                onChangeText={onChange}
                onBlur={onBlur}
                value={value}
                error={errors.otp?.message}
                placeholder="000000"
                keyboardType="number-pad"
                maxLength={6}
              />
            )}
          />
          <View className="items-center">
            <TouchableOpacity onPress={resendOtp} activeOpacity={0.7}>
              <Text className="font-quicksand-semibold text-primary text-sm">
                Resend
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <Button onPress={handleSubmit(onSubmit)} label="Verify" />
      </SafeAreaView>
    </KeyboardAwareScrollView>
  );
}
