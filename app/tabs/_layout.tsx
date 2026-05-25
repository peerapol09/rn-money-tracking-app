import { Feather } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#ffffff", // สีไอคอนตอนที่กดเลือก
        tabBarInactiveTintColor: "rgba(255, 255, 255, 0.45)", // สีไอคอนตอนปกติ

        // ดีไซน์แถบเมนูด้านล่าง สีเขียวหัวเป็ดแบนราบตามบรีฟเป๊ะๆ
        tabBarStyle: {
          backgroundColor: "#208174",
          borderTopWidth: 0,
          height: 65,
          paddingBottom: 5,
        },
        headerShown: false, // ซ่อน Header ด้านบนเพื่อดีไซน์หน้าจอเอง
        tabBarShowLabel: false, // ซ่อนตัวหนังสือเพื่อให้เหมือนในภาพตัวอย่าง
      }}
    >
      {/* 📥 หน้าที่ 1: รายรับ (ปุ่มซ้ายสุด) */}
      <Tabs.Screen
        name="income"
        options={{
          tabBarIcon: ({ color }) => (
            <Feather name="download" size={24} color={color} />
          ),
        }}
      />

      {/* 🏠 หน้าที่ 2: หน้าหลัก Dashboard (ปุ่มกลาง) */}
      <Tabs.Screen
        name="home"
        options={{
          tabBarIcon: ({ color }) => (
            <Feather name="home" size={26} color={color} />
          ),
        }}
      />

      {/* 📤 หน้าที่ 3: รายจ่าย (ปุ่มขวาสุด) */}
      <Tabs.Screen
        name="expenses"
        options={{
          tabBarIcon: ({ color }) => (
            <Feather name="upload" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
