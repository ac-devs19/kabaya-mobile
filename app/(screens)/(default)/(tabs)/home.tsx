import axios from "@/api/axios";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { ChevronsDownUp, ChevronsUpDown } from "lucide-react-native";
import { useState } from "react";
import { Image, ScrollView, TouchableOpacity, View } from "react-native";
import { router } from "expo-router";

interface LinkSystem {
  label: string;
  icon: string;
  href: string;
  is_active: string;
}

export default function Home() {
  const { user } = useAuth();
  const [expanded, setExpanded] = useState(false);

  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour < 12) {
      return "Good Morning";
    } else if (hour < 18) {
      return "Good Afternoon";
    } else {
      return "Good Evening";
    }
  };

  const getLinkSystem = async () => {
    const { data } = await axios.get("/link-systems");
    return data;
  };

  const { data, isLoading } = useQuery<LinkSystem[]>({
    queryKey: ["link-systems"],
    queryFn: getLinkSystem,
  });

  const visibleItems = expanded ? data : data?.slice(0, 7);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        flexGrow: 1,
      }}
    >
      <View className="gap-8">
        <View className="px-5">
          <View className="flex-row items-center justify-between">
            <View className="gap-1">
              <Text className="font-quicksand-bold text-2xl">
                {getGreeting()},
              </Text>
              <Text className="font-quicksand-bold text-2xl">
                {user?.first_name}
              </Text>
            </View>
            <Image
              resizeMode="contain"
              source={require("@/assets/images/kabaya/wonderful-opol.png")}
              className="size-[120px]"
            />
          </View>
        </View>
        <View className="flex-row flex-wrap px-3">
          {visibleItems?.map((item, index) => (
            <View key={index} className="w-1/4 p-2 items-center gap-2">
              <TouchableOpacity
                onPress={() =>
                  router.push({
                    pathname: "/webview",
                    params: { url: item.href },
                  })
                }
                activeOpacity={0.7}
                className="border-2 border-primary w-full aspect-square rounded-full items-center justify-center overflow-hidden"
              >
                <Image
                  resizeMode="contain"
                  source={{
                    uri: `http://192.168.0.12:8000/storage/${item.icon}`,
                  }}
                  className="size-full"
                />
              </TouchableOpacity>
              <Text
                numberOfLines={2}
                className="text-center font-quicksand-medium text-xs"
              >
                {item.label}
              </Text>
            </View>
          ))}
          {data && data?.length > 7 && (
            <View className="w-1/4 p-2 items-center gap-2">
              <TouchableOpacity
                onPress={() => setExpanded(!expanded)}
                activeOpacity={0.7}
                className="bg-secondary w-full aspect-square rounded-full items-center justify-center overflow-hidden"
              >
                <Icon
                  as={expanded ? ChevronsDownUp : ChevronsUpDown}
                  size={22}
                  strokeWidth={1.5}
                  className="text-primary"
                />
              </TouchableOpacity>
              <Text
                numberOfLines={2}
                className="text-center font-quicksand-medium text-xs"
              >
                {expanded ? "Show Less" : "Show More"}
              </Text>
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );
}
