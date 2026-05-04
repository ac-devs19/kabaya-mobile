import { Modal, View } from "react-native";
import LottieView from "lottie-react-native";
import { useLoader } from "@/hooks/useLoader";

export function Loader() {
  const loader = useLoader((state) => state.loader);

  return (
    <Modal
      visible={loader}
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent
      backdropColor="#00000005"
    >
      <View className="flex-1 items-center justify-center">
        <LottieView
          style={{
            width: 150,
            height: 150,
          }}
          source={require("@/assets/animations/liquid-4-dot-loader.json")}
          autoPlay
          loop
        />
      </View>
    </Modal>
  );
}
