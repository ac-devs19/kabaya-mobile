import Button from "@/components/button";
import Input from "@/components/input";
import { Text } from "@/components/ui/text";
import { useAuth } from "@/hooks/useAuth";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { z } from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";

export default function ResetPassword() {
  const { resetPassword } = useAuth();

  const formSchema = z.object({
    password: z
      .string()
      .nonempty("The password field is required.")
      .min(8, "The password must be at least 8 characters."),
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

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    resetPassword(data);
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
        <Text className="font-quicksand-bold text-2xl">
          Reset your password
        </Text>
        <View className="flex-1">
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
                placeholder="Your new password"
                secureTextEntry
              />
            )}
          />
        </View>
        <Button onPress={handleSubmit(onSubmit)} label="Save changes" />
      </SafeAreaView>
    </KeyboardAwareScrollView>
  );
}
