import AppLogo from "@/components/app-logo";
import Button from "@/components/button";
import Input from "@/components/input";
import InputPhone from "@/components/input-phone";
import { Text } from "@/components/ui/text";
import { router } from "expo-router";
import { TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { z } from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/hooks/useAuth";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";

export default function SignIn() {
  const { signIn } = useAuth();

  const formSchema = z.object({
    mobile_number: z
      .string()
      .nonempty("The mobile number field is required.")
      .regex(/^[0-9]+$/, "The mobile number must be numeric.")
      .length(10, "The mobile number must be exactly 10 digits.")
      .regex(/^9\d{9}$/, "The mobile number must start with 9."),
    password: z.string().nonempty("The password field is required."),
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      mobile_number: "",
      password: "",
    },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    signIn(data);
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
        <View className="flex-1 items-center gap-12">
          <AppLogo className="w-48 h-20" />
          <View className="w-full gap-6">
            <Controller
              control={control}
              name="mobile_number"
              render={({ field: { onChange, onBlur, value } }) => (
                <InputPhone
                  onChangeText={onChange}
                  onBlur={onBlur}
                  value={value}
                  error={errors.mobile_number?.message}
                />
              )}
            />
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
            <View className="items-center">
              <TouchableOpacity
                onPress={() => router.navigate("/forgot-password")}
                activeOpacity={0.7}
              >
                <Text className="font-quicksand-semibold text-primary text-sm">
                  Forgot your password?
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <Button onPress={handleSubmit(onSubmit)} label="Log in" />
      </SafeAreaView>
    </KeyboardAwareScrollView>
  );
}
