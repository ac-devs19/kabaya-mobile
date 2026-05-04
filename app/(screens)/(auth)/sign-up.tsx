import Button from "@/components/button";
import Input from "@/components/input";
import InputPhone from "@/components/input-phone";
import { Text } from "@/components/ui/text";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { z } from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/hooks/useAuth";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import Select from "@/components/select";
import { suffixs } from "@/components/others";

export default function SignUp() {
  const { signUp } = useAuth();

  const formSchema = z.object({
    first_name: z.string().nonempty("The first name field is required."),
    middle_name: z.string().optional(),
    last_name: z.string().nonempty("The last name field is required."),
    suffix: z.string().optional(),
    mobile_number: z
      .string()
      .nonempty("The mobile number field is required.")
      .regex(/^[0-9]+$/, "The mobile number must be numeric.")
      .length(10, "The mobile number must be exactly 10 digits.")
      .regex(/^9\d{9}$/, "The mobile number must start with 9."),
    email: z
      .email("Email address must be a valid email.")
      .optional()
      .or(z.literal("")),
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
      first_name: "",
      middle_name: "",
      last_name: "",
      suffix: "",
      mobile_number: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    signUp(data);
  };

  return (
    <KeyboardAwareScrollView
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{
        flexGrow: 1,
      }}
    >
      <SafeAreaView edges={["bottom"]} className="flex-1 p-6 gap-12">
        <Text className="font-quicksand-bold text-2xl">Create an account</Text>
        <View className="flex-1 gap-6">
          <Controller
            control={control}
            name="first_name"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                onChangeText={onChange}
                onBlur={onBlur}
                value={value}
                error={errors.first_name?.message}
                label="First name"
                placeholder="Your first name"
              />
            )}
          />
          <Controller
            control={control}
            name="middle_name"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                onChangeText={onChange}
                onBlur={onBlur}
                value={value}
                error={errors.middle_name?.message}
                label="Middle name (Optional)"
                placeholder="Your middle name"
              />
            )}
          />
          <Controller
            control={control}
            name="last_name"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                onChangeText={onChange}
                onBlur={onBlur}
                value={value}
                error={errors.last_name?.message}
                label="Last name"
                placeholder="Your last name"
              />
            )}
          />
          <Controller
            control={control}
            name="suffix"
            render={({ field: { onChange, value } }) => (
              <Select
                label="Suffix (Optional)"
                placeholder="Select your suffix"
                items={suffixs}
                value={value}
                onChange={onChange}
                error={errors.suffix?.message}
              />
            )}
          />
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
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                onChangeText={onChange}
                onBlur={onBlur}
                value={value}
                error={errors.email?.message}
                label="Email address (Optional)"
                placeholder="Your email address"
                keyboardType="email-address"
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
                placeholder="Create a password"
                secureTextEntry
              />
            )}
          />
        </View>
        <Button onPress={handleSubmit(onSubmit)} label="Continue" />
      </SafeAreaView>
    </KeyboardAwareScrollView>
  );
}
