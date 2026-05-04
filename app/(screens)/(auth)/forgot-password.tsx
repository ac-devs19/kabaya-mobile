import Button from "@/components/button";
import InputPhone from "@/components/input-phone";
import { Text } from "@/components/ui/text";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { z } from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { useAuth } from "@/hooks/useAuth";

export default function ForgotPassword() {
  const { forgotPassword } = useAuth();

  const formSchema = z.object({
    mobile_number: z
      .string()
      .nonempty("The mobile number field is required.")
      .regex(/^[0-9]+$/, "The mobile number must be numeric.")
      .length(10, "The mobile number must be exactly 10 digits.")
      .regex(/^9\d{9}$/, "The mobile number must start with 9."),
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      mobile_number: "",
    },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    forgotPassword(data);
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
          <Text className="font-quicksand-bold text-2xl">
            Enter your number
          </Text>
          <Text className="text-sm text-muted-foreground font-quicksand-medium">
            Please use the the number registered to your Kabaya account
          </Text>
        </View>
        <View className="flex-1">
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
        </View>
        <Button onPress={handleSubmit(onSubmit)} label="Next" />
      </SafeAreaView>
    </KeyboardAwareScrollView>
  );
}
