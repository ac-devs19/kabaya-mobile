import { Keyboard } from "react-native";
import { create } from "zustand";

interface LoaderState {
  loader: boolean;
  setLoader: (value: boolean) => void;
}

export const useLoader = create<LoaderState>((set) => ({
  loader: false,
  setLoader: (value) => {
    if (Keyboard.isVisible()) {
      Keyboard.dismiss();
    }
    set({ loader: value });
  },
}));
