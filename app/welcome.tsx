import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width, height } = Dimensions.get("window");

// 🎨 ปรับสีให้ตรงกับ HomeScreen (Deep Dark & Emerald Neon)
const COLORS = {
  bgGradientStart: "#0F172A", // Slate 900
  bgGradientEnd: "#020617", // Slate 950 (Deep Dark)
  textMain: "#F8FAFC", // Slate 50
  textMuted: "#94A3B8", // Slate 400
  accent: "#10B981", // Emerald 500
  accentDark: "#047857", // Emerald 700
  white: "#FFFFFF",
};

export default function WelcomeScreen() {
  const router = useRouter();

  // 🎬 Animations Logic
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(40)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(slideUpAnim, {
        toValue: 0,
        friction: 7,
        tension: 35,
        useNativeDriver: true,
      }),
    ]).start();

    // 🕺 อนิเมชันตัวละครลอยขึ้น-ลงแบบนุ่มนวล (Float Animation)
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -15,
          duration: 2800,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 2800,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[COLORS.bgGradientStart, COLORS.bgGradientEnd]}
        style={styles.background}
      >
        {/* 🌌 Cyber Neon Orbit Line (ปรับให้แมทช์สีเขียวเรืองแสง) */}
        <View style={styles.orbitContainer}>
          <View style={styles.orbitCircle1} />
          <View style={styles.orbitCircle2} />
          <View style={styles.orbitCircle3} />
        </View>

        <Animated.View
          style={[
            styles.content,
            { opacity: fadeAnim, transform: [{ translateY: slideUpAnim }] },
          ]}
        >
          {/* 🕺 Hero Image Section */}
          <Animated.View
            style={[
              styles.imageContainer,
              { transform: [{ translateY: floatAnim }] },
            ]}
          >
            <Image
              source={require("../assets/images/welcome.png")}
              style={styles.heroImage}
              resizeMode="contain"
            />
          </Animated.View>

          {/* 📝 Text Section (จัดสัดส่วนและเน้นคำสำคัญ) */}
          <View style={styles.textWrapper}>
            <Text style={styles.title}>
              จัดการ <Text style={{ color: COLORS.accent }}>รายรับรายจ่าย</Text>
              {"\n"}ให้เป็นเรื่องง่าย
            </Text>
            <Text style={styles.subtitle}>
              บันทึกเงินออม ตรวจสอบพฤติกรรมการใช้จ่าย{"\n"}
              และสร้างวินัยทางการเงินที่มั่นคงให้ตัวคุณ
            </Text>
          </View>

          {/* 🔘 Button Section (Glow & Premium Styling) */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => router.replace("/tabs/home")}
            style={styles.buttonContainer}
          >
            <LinearGradient
              colors={[COLORS.accent, COLORS.accentDark]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.button}
            >
              <Text style={styles.buttonText}>
                เริ่มต้นสร้างอนาคตทางการเงิน
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* ⚪ Pagination Dots */}
          <View style={styles.paginationContainer}>
            <View style={styles.dotActive} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </Animated.View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgGradientEnd,
  },
  background: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  orbitContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    top: -height * 0.05,
  },
  orbitCircle1: {
    position: "absolute",
    width: width * 1.2,
    height: width * 1.2,
    borderRadius: (width * 1.2) / 2,
    borderWidth: 1.5,
    borderColor: "rgba(16, 185, 129, 0.04)",
  },
  orbitCircle2: {
    position: "absolute",
    width: width * 0.85,
    height: width * 0.85,
    borderRadius: (width * 0.85) / 2,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.08)",
  },
  orbitCircle3: {
    position: "absolute",
    width: width * 0.55,
    height: width * 0.55,
    borderRadius: (width * 0.55) / 2,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.12)",
  },
  content: {
    flex: 1,
    width: "100%",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 45,
    paddingHorizontal: 30,
  },
  imageContainer: {
    width: width * 0.85,
    height: height * 0.42,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  textWrapper: {
    alignItems: "center",
    width: "100%",
    paddingHorizontal: 10,
  },
  title: {
    fontFamily: "Kanit-Bold",
    fontSize: 32,
    color: COLORS.textMain,
    textAlign: "center",
    lineHeight: 44,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontFamily: "Kanit-Regular",
    fontSize: 15,
    color: COLORS.textMuted,
    textAlign: "center",
    lineHeight: 24,
    marginTop: 14,
  },
  buttonContainer: {
    width: "100%",
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 8,
  },
  button: {
    width: "100%",
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    fontFamily: "Kanit-Bold",
    fontSize: 16,
    color: "#ffffff",
    letterSpacing: 0.5,
  },
  paginationContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  dotActive: {
    width: 24,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.accent,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#1E293B", // สีเข้าคู่กับตัว Card ในระบบหลัก
  },
});
