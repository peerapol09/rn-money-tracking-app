import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient"; // เพิ่มมิติความเรียบหรูด้วย Gradient
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// 🎨 ปรับ Palette สีใหม่: ดำดุดันและเขียวนีออนหรูหรา
const COLORS = {
  background: "#020617", // Slate 950 (ดำลึกพิเศษ)
  cardBg: "#0F172A", // Slate 900 (สำหรับองค์ประกอบภายใน)
  accent: "#10B981", // Emerald 500 (เขียวเรืองแสง)
  accentDark: "#047857", // Emerald 700 (เขียวโทนเข้ม)
  textMain: "#F8FAFC", // Slate 50 (ขาวนวลสบายตา)
  textMuted: "#64748B", // Slate 500 (เทาคมเข้ม)
  white: "#FFFFFF",
};

export default function WelcomeScreen() {
  const router = useRouter();
  const [checking, setChecking] = useState<boolean>(true);

  useEffect(() => {
    // จำลองการโหลดระบบตัวแปรเริ่มต้น 1.5 วินาทีเพื่อความสมูท
    const timer = setTimeout(() => {
      setChecking(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleStart = () => {
    router.replace("/tabs/home");
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* ปรับ StatusBar ให้เป็น light-content เพื่อกลืนไปกับพื้นหลังสีดำ */}
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      <View style={styles.content}>
        {/* 💳 โลโก้แอปดีไซน์มินิมอลแบบดุดัน */}

        <View style={styles.logoContainer}>
          <View style={styles.iconBg}>
            <Feather name="credit-card" size={44} color={COLORS.accent} />
          </View>
          <Text style={styles.title}>
            Money <Text style={{ color: COLORS.accent }}>App</Text>
          </Text>
          <Text style={styles.subtitle}>แอปพลิเคชันจัดการรายรับ - รายจ่าย</Text>
        </View>

        {/* 🔘 ส่วนแสดงสถานะการโหลด หรือ ปุ่มกดเข้าแอป */}
        <View style={styles.footer}>
          {checking ? (
            <View style={styles.loadingWrapper}>
              <ActivityIndicator size="large" color={COLORS.accent} />
              <Text style={styles.loadingText}>
                กำลังเตรียมความพร้อมของระบบ...
              </Text>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.buttonContainer}
              onPress={handleStart}
              activeOpacity={0.85}
            >
              <LinearGradient
                colors={[COLORS.accent, COLORS.accentDark]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.button}
              >
                <Text style={styles.buttonText}>เริ่มต้นใช้งาน</Text>
                <Feather
                  name="arrow-right"
                  size={20}
                  color={COLORS.white}
                  style={styles.buttonIcon}
                />
              </LinearGradient>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 32,
    paddingVertical: 60,
  },
  logoContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 40,
  },
  iconBg: {
    width: 110,
    height: 110,
    borderRadius: 32, // ทรง Squircle แบบโมเดิร์น
    backgroundColor: COLORS.cardBg,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 28,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.15)", // เส้นขอบสีเขียวบางๆ
    // เอฟเฟกต์แสงเรืองแสงสีเขียวนีออน (Neon Glow)
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  title: {
    fontFamily: "Kanit-Bold",
    fontSize: 36,
    color: COLORS.textMain,
    marginBottom: 10,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontFamily: "Kanit-Regular",
    fontSize: 15,
    color: COLORS.textMuted,
    letterSpacing: 0.2,
  },
  footer: {
    width: "100%",
    marginBottom: 10,
  },
  loadingWrapper: {
    alignItems: "center",
    gap: 14,
  },
  loadingText: {
    fontFamily: "Kanit-Regular",
    fontSize: 14,
    color: COLORS.textMuted,
    letterSpacing: 0.3,
  },
  buttonContainer: {
    width: "100%",
    // เงาใต้ปุ่มเพิ่มมิติความพรีเมียม
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  button: {
    height: 56,
    borderRadius: 28,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  buttonText: {
    fontFamily: "Kanit-Bold",
    fontSize: 18,
    color: COLORS.white,
    letterSpacing: 0.5,
  },
  buttonIcon: {
    marginLeft: 10,
  },
});
