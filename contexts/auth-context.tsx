import React, { createContext, useState, useEffect } from "react";
import axios from "@/api/axios";
import { setToken } from "@/services/auth-storage";
import { Alert, Platform } from "react-native";
import * as Application from "expo-application";
import { router } from "expo-router";
import { useLoader } from "@/hooks/useLoader";

interface UserSession {
  device_id: string;
  required_password: number;
  is_biometric: number;
}

interface User {
  id_number: string;
  first_name: string;
  middle_name: string;
  last_name: string;
  suffix: string;
  user_name: string;
  gender: string;
  birth_date: string;
  profile_picture: string;
  mobile_number: string;
  mobile_verified_at: string;
  email: string;
  email_verified_at: string;
  province: string;
  municipality: string;
  barangay: string;
  street_name: string;
  postal_code: string;
  user_verified_at: string;
  role: string;
  user_session: UserSession;
}

interface AuthContextType {
  device_name: string;
  device_id: string;
  user: User | null;
  loading: boolean;
  mobile_number: string;
  is_forgot: boolean;

  initDeviceId: () => Promise<void>;
  getUser: () => Promise<void>;
  login: (data: any) => Promise<void>;
  signIn: (data: any) => Promise<void>;
  forgotPassword: (data: any) => Promise<void>;
  resetPassword: (data: any) => Promise<void>;
  signUp: (data: any) => Promise<void>;
  verifyOtp: (data: any) => Promise<void>;
  resendOtp: () => Promise<void>;
  logout: () => Promise<void>;
  lock: () => Promise<void>;
  biometrics: (data: any) => Promise<void>;
  setLoading: (loading: boolean) => void;
  changePassword: (data: any) => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: React.PropsWithChildren) => {
  const [device_id, setDeviceId] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobile_number, setMobileNumber] = useState("");
  const [is_forgot, setIsForgot] = useState(false);
  const setLoader = useLoader((state) => state.setLoader);

  const device_name = `${Platform.OS}-${Platform.Version}`;

  const initDeviceId = async () => {
    let id = "";
    if (Platform.OS === "android") {
      id = Application.getAndroidId();
    } else {
      id = (await Application.getIosIdForVendorAsync()) ?? "";
    }
    setDeviceId(id);
  };

  const getUser = async () => {
    try {
      const { data } = await axios.get("/user");
      setUser(data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  const login = async (data: any) => {
    try {
      await axios.post("/login", data);
      await getUser();
    } catch (e: any) {
      Alert.alert("Error!", e.response?.data?.message);
    }
  };

  const signIn = async (data: any) => {
    setLoader(true);
    try {
      const response = await axios.post("/sign-in", {
        ...data,
        device_name,
        device_id,
      });
      await setToken(response.data.token);
      await getUser();
    } catch (e: any) {
      Alert.alert("Error!", e.response?.data?.message);
    } finally {
      setLoader(false);
    }
  };

  const forgotPassword = async (data: any) => {
    setLoader(true);
    try {
      const response = await axios.post("/forgot-password", data);
      setMobileNumber(response.data.mobile_number);
      setIsForgot(true);
      router.navigate("/otp-verification");
    } catch (e: any) {
      Alert.alert("Error!", e.response?.data?.message);
    } finally {
      setLoader(false);
    }
  };

  const resetPassword = async (data: any) => {
    setLoader(true);
    try {
      await axios.post("/reset-password", {
        ...data,
        mobile_number,
      });
      setMobileNumber("");
      setIsForgot(false);
      router.dismissAll();
      router.replace("/sign-in");
    } catch (e: any) {
      Alert.alert("Error!", e.response?.data?.message);
    } finally {
      setLoader(false);
    }
  };

  const signUp = async (data: any) => {
    setLoader(true);
    try {
      const response = await axios.post("/sign-up", data);
      setMobileNumber(response.data.mobile_number);
      router.navigate("/otp-verification");
    } catch (e: any) {
      Alert.alert("Error!", e.response?.data?.message);
    } finally {
      setLoader(false);
    }
  };

  const verifyOtp = async (data: any) => {
    setLoader(true);
    try {
      const response = await axios.post("/verify-otp", {
        ...data,
        mobile_number,
        device_name,
        device_id,
        is_forgot,
      });

      if (!is_forgot) {
        await setToken(response.data.token);
        await getUser();
        setMobileNumber("");
      } else {
        router.navigate("/reset-password");
      }
    } catch (e: any) {
      Alert.alert("Error!", e.response?.data?.message);
    } finally {
      setLoader(false);
    }
  };

  const resendOtp = async () => {
    setLoader(true);
    try {
      await axios.post("/resend-otp", { mobile_number });
    } catch (e: any) {
      Alert.alert("Error!", e.response?.data?.message);
    } finally {
      setLoader(false);
    }
  };

  const logout = async () => {
    setLoader(true);
    try {
      await axios.get("/logout", {
        params: { device_id },
      });
      await setToken(null);
      setUser(null);
    } catch (e) {
      console.log(e);
    } finally {
      setLoader(false);
    }
  };

  const lock = async () => {
    setLoader(true);
    try {
      await axios.post("/lock", { device_id });
      await getUser();
    } catch (e) {
      console.log(e);
    } finally {
      setLoader(false);
    }
  };

  const biometrics = async (data: any) => {
    try {
      await axios.post("/biometrics", { ...data, device_id });
      await getUser();
    } catch (e) {
      console.log(e);
    }
  };

  const changePassword = async (data: any) => {
    setLoader(true);
    try {
      await axios.post("/change-password", { ...data });
    } catch (e: any) {
      Alert.alert("Error!", e.response?.data?.message);
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    initDeviceId();
    getUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        device_name,
        device_id,
        user,
        loading,
        mobile_number,
        is_forgot,
        initDeviceId,
        getUser,
        login,
        signIn,
        forgotPassword,
        resetPassword,
        signUp,
        verifyOtp,
        resendOtp,
        logout,
        lock,
        biometrics,
        setLoading,
        changePassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
