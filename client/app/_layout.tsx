import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import "@/global.css";
import { useEffect } from "react";
import * as SplashScreen from "expo-splash-screen";
import { Platform, StatusBar } from "react-native";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "Livvic-Bold": require("@/assets/fonts/Livvic-Bold.ttf"),
    "Livvic-Medium": require("@/assets/fonts/Livvic-Medium.ttf"),
    "Livvic-SemiBold": require("@/assets/fonts/Livvic-SemiBold.ttf"),
    "Livvic-Regular": require("@/assets/fonts/Livvic-Regular.ttf"),
  });

  useEffect(() => {
    async function prepare() {
      await SplashScreen.preventAutoHideAsync();
      setTimeout(() => {
        if (fontsLoaded) {
          SplashScreen.hideAsync();
        }
      }, 3000); // Hide splash screen after 3s max
    }
    prepare();
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <>
      {/* Explicitly setting StatusBar style */}
      {/* <StatusBar barStyle="dark-content" 
      backgroundColor={Platform.OS === 'android' ? '#000000' : undefined}
      translucent={true}
      /> */}

      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
    </>
  );
}
