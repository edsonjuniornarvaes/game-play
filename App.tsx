import "react-native-gesture-handler";
import React from "react";
import { StatusBar } from "expo-status-bar";

import { Inter_400Regular, Inter_500Medium } from "@expo-google-fonts/inter";
import {
  Rajdhani_500Medium,
  Rajdhani_700Bold,
} from "@expo-google-fonts/rajdhani";
import { useFonts } from "expo-font";

import { AuthProvider } from "./src/hooks/auth";

import { Routes } from "./src/routes";
import { Background } from "./src/components/Background";

export default function App() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Rajdhani_500Medium,
    Rajdhani_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <Background>
<StatusBar style="light" />
      <AuthProvider>
        <Routes />
      </AuthProvider>
    </Background>
  );
}
