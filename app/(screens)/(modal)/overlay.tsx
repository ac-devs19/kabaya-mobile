import AppLogo from "@/components/app-logo";
import { View } from "react-native";

export default function Overlay() {
  return (
    <View className="flex-1 items-center justify-center">
      <AppLogo className="w-48 h-20" />
    </View>
  );
}
