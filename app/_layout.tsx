import { Stack } from "expo-router";
import React from "react";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* หน้า Splash Screen แรกสุด */}
      <Stack.Screen name="index" />
      {/* หน้า Welcome หน้าสอง */}
      <Stack.Screen name="welcome" />
      {/* กลุ่มหน้าแถบเมนูด้านล่าง */}
      <Stack.Screen name="tabs" />
    </Stack>
  );
}
