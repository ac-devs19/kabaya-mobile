import { Loader } from "@/components/loader";
import { Stack } from "expo-router";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { InactivityProvider } from "@/contexts/inactivity-context";
import { useAuth } from "@/hooks/useAuth";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

export default function ScreenLayout() {
  const { user } = useAuth();

  return (
    <BottomSheetModalProvider>
      <KeyboardProvider>
        <InactivityProvider>
          <QueryClientProvider client={queryClient}>
            <Stack
              screenOptions={{
                headerShown: false,
              }}
            >
              <Stack.Protected guard={!user}>
                <Stack.Screen name="on-boarding" />
                <Stack.Screen name="(auth)" />
              </Stack.Protected>
              <Stack.Protected guard={!!user}>
                <Stack.Screen name="(default)" />
              </Stack.Protected>
              <Stack.Screen
                options={{
                  animation: "fade",
                  animationDuration: 500,
                }}
                name="(modal)/overlay"
              />
            </Stack>
          </QueryClientProvider>
        </InactivityProvider>
        <Loader />
      </KeyboardProvider>
    </BottomSheetModalProvider>
  );
}
