import { router } from "expo-router";
import React, { useEffect, useRef, useCallback } from "react";
import { AppState, AppStateStatus, Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAuth } from "@/hooks/useAuth";

const LOCK_TIME = 60000;

export const InactivityProvider = ({ children }: React.PropsWithChildren) => {
  const appState = useRef(AppState.currentState);
  const { lock, user } = useAuth();

  const recordStartTime = async () => {
    await AsyncStorage.setItem("startTime", Date.now().toString());
  };

  const handleAppState = useCallback(
    async (nextAppState: AppStateStatus) => {
      if (Platform.OS === "ios") {
        if (nextAppState === "inactive") {
          router.push("/overlay");
        } else {
          if (router.canGoBack()) {
            router.back();
          }
        }
      }

      if (nextAppState === "background") {
        await recordStartTime();
      }

      if (nextAppState === "active" && appState.current === "background") {
        const startTime = await AsyncStorage.getItem("startTime");

        if (startTime) {
          const diff = Date.now() - Number(startTime);

          if (user && diff > LOCK_TIME) {
            await lock();
          }
        }
      }

      appState.current = nextAppState;
    },
    [lock, user],
  );

  useEffect(() => {
    const subscription = AppState.addEventListener("change", handleAppState);

    return () => {
      subscription.remove();
    };
  }, [handleAppState]);

  return <>{children}</>;
};
