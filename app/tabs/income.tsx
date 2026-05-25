import React, { useEffect, useState } from "react";
import {
  Alert,
  Animated,
  Dimensions,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { supabase } from "../../services/supabase";

const { width } = Dimensions.get("window");

const COLORS = {
  bg: "#050A0E",
  surface: "#0D1117",
  card: "#111827",
  cardBorder: "#1F2937",
  accent: "#00FFA3", // neon emerald
  accentDim: "#00FFA315",
  accentGlow: "#00FFA340",
  accentMid: "#00E090",
  gold: "#F59E0B",
  text: "#F0FDF4",
  textSub: "#6B7280",
  textMid: "#9CA3AF",
  white: "#FFFFFF",
  lineColor: "#1F2937",
  danger: "#FF4D6D",
};

export default function IncomeScreen() {
  const [note, setNote] = useState<string>("");
  const [amount, setAmount] = useState<string>("");
  const [currentDateLabel, setCurrentDateLabel] = useState<string>("");
  const [noteActive, setNoteActive] = useState(false);
  const [amountActive, setAmountActive] = useState(false);
  const pulseAnim = new Animated.Value(1);

  useEffect(() => {
    const today = new Date();
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    setCurrentDateLabel(today.toLocaleDateString("th-TH", options));
  }, []);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.04,
          duration: 1800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1800,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  const handleSaveIncome = async () => {
    if (!note.trim()) {
      Alert.alert("แจ้งเตือน", "กรุณากรอกชื่อรายการเงินเข้า");
      return;
    }
    const parsedAmount = parseFloat(amount);
    if (!amount || isNaN(parsedAmount) || parsedAmount <= 0) {
      Alert.alert("แจ้งเตือน", "กรุณากรอกจำนวนเงินเข้าที่ถูกต้อง");
      return;
    }
    try {
      const todayIso = new Date().toISOString().split("T")[0];
      const { error } = await supabase
        .from("transactions")
        .insert([
          { note, amount: parsedAmount, date: todayIso, type: "income" },
        ]);
      if (error) throw error;
      Alert.alert("สำเร็จ", "บันทึกรายการรายรับเรียบร้อยแล้ว", [
        {
          text: "ตกลง",
          onPress: () => {
            setNote("");
            setAmount("");
          },
        },
      ]);
    } catch (error: any) {
      console.error("Save income error:", error);
      Alert.alert(
        "เกิดข้อผิดพลาด",
        error.message || "ไม่สามารถบันทึกข้อมูลได้",
      );
    }
  };

  const formattedAmount = amount
    ? parseFloat(amount).toLocaleString("th-TH", { minimumFractionDigits: 2 })
    : "0.00";

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* ═══ HEADER ═══ */}
        <View style={styles.header}>
          {/* Decorative lines */}
          <View style={styles.headerLineTop} />
          <View style={styles.headerLineAccent} />

          <View style={styles.headerInner}>
            <View>
              <View style={styles.badgeRow}>
                <View style={styles.dot} />
                <Text style={styles.badgeText}>WALLET MANAGER</Text>
              </View>
              <Text style={styles.headerName}>Peerapol Thuphoom</Text>
              <Text style={styles.headerDate}>{currentDateLabel}</Text>
            </View>
            r
            <View style={styles.avatarWrap}>
              <View style={styles.avatarRing}>
                <Image
                  source={require("../../assets/images/profile.jpg")}
                  style={styles.avatar}
                />
              </View>
              <View style={styles.avatarStatusDot} />
            </View>
          </View>
        </View>

        {/* ═══ LIVE AMOUNT PREVIEW ═══ */}
        <Animated.View
          style={[styles.previewCard, { transform: [{ scale: pulseAnim }] }]}
        >
          <View style={styles.previewGlow} />
          <Text style={styles.previewLabel}>INCOME AMOUNT</Text>
          <View style={styles.previewAmountRow}>
            <Text style={styles.previewCurrency}>฿</Text>
            <Text style={styles.previewAmount}>{formattedAmount}</Text>
          </View>
          {note.trim() ? (
            <Text style={styles.previewNote}>"{note}"</Text>
          ) : (
            <Text style={styles.previewNotePlaceholder}>
              — รายการยังไม่ได้กรอก —
            </Text>
          )}
          {/* Corner marks */}
          <View style={[styles.cornerMark, styles.cornerTL]} />
          <View style={[styles.cornerMark, styles.cornerTR]} />
          <View style={[styles.cornerMark, styles.cornerBL]} />
          <View style={[styles.cornerMark, styles.cornerBR]} />
        </Animated.View>

        {/* ═══ FORM ═══ */}
        <View style={styles.formSection}>
          {/* Note field */}
          <View style={styles.fieldGroup}>
            <View style={styles.fieldLabelRow}>
              <Text style={styles.fieldIndex}>01</Text>
              <Text style={styles.fieldLabel}>รายการเงินเข้า</Text>
            </View>
            <View
              style={[styles.inputBox, noteActive && styles.inputBoxActive]}
            >
              <TextInput
                style={styles.input}
                placeholder="เช่น เงินเดือน / ค่าฟรีแลนซ์ / โบนัส"
                placeholderTextColor={COLORS.textSub}
                value={note}
                onChangeText={setNote}
                onFocus={() => setNoteActive(true)}
                onBlur={() => setNoteActive(false)}
                selectionColor={COLORS.accent}
              />
              {noteActive && <View style={styles.inputActiveLine} />}
            </View>
          </View>

          {/* Amount field */}
          <View style={styles.fieldGroup}>
            <View style={styles.fieldLabelRow}>
              <Text style={styles.fieldIndex}>02</Text>
              <Text style={styles.fieldLabel}>จำนวนเงิน (บาท)</Text>
            </View>
            <View
              style={[styles.inputBox, amountActive && styles.inputBoxActive]}
            >
              <Text style={styles.currencyPrefix}>฿</Text>
              <TextInput
                style={[styles.input, styles.inputAmount]}
                placeholder="0.00"
                placeholderTextColor={COLORS.textSub}
                keyboardType="numeric"
                value={amount}
                onChangeText={setAmount}
                onFocus={() => setAmountActive(true)}
                onBlur={() => setAmountActive(false)}
                selectionColor={COLORS.accent}
              />
              {amountActive && <View style={styles.inputActiveLine} />}
            </View>
          </View>

          {/* Divider */}
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerLabel}>CONFIRM</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Submit */}
          <TouchableOpacity
            style={styles.submitBtn}
            activeOpacity={0.75}
            onPress={handleSaveIncome}
          >
            <View style={styles.submitBtnInner}>
              <Text style={styles.submitBtnText}>บันทึกเงินเข้า</Text>
              <Text style={styles.submitBtnArrow}>→</Text>
            </View>
            <View style={styles.submitBtnGlow} />
          </TouchableOpacity>

          <Text style={styles.footerNote}>
            ข้อมูลจะถูกบันทึกลงฐานข้อมูลทันที
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  scroll: {
    paddingBottom: 40,
  },

  /* ── HEADER ── */
  header: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 28,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    overflow: "hidden",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lineColor,
  },
  headerLineTop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: COLORS.lineColor,
  },
  headerLineAccent: {
    position: "absolute",
    top: 0,
    left: 24,
    width: 60,
    height: 2,
    backgroundColor: COLORS.accent,
  },
  headerInner: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  badgeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.accent,
  },
  badgeText: {
    fontFamily: "Kanit-Regular",
    fontSize: 10,
    letterSpacing: 2,
    color: COLORS.accent,
  },
  headerName: {
    fontFamily: "Kanit-Bold",
    fontSize: 20,
    color: COLORS.text,
    letterSpacing: 0.5,
  },
  headerDate: {
    fontFamily: "Kanit-Regular",
    fontSize: 12,
    color: COLORS.textSub,
    marginTop: 2,
  },
  avatarWrap: {
    position: "relative",
  },
  avatarRing: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1.5,
    borderColor: COLORS.accent,
    padding: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  avatarStatusDot: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.accent,
    borderWidth: 2,
    borderColor: COLORS.surface,
  },

  /* ── PREVIEW CARD ── */
  previewCard: {
    marginHorizontal: 20,
    marginTop: 22,
    backgroundColor: COLORS.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.accentGlow,
    padding: 24,
    alignItems: "center",
    overflow: "hidden",
    position: "relative",
  },
  previewGlow: {
    position: "absolute",
    top: -40,
    left: "50%",
    marginLeft: -80,
    width: 160,
    height: 100,
    borderRadius: 80,
    backgroundColor: COLORS.accentDim,
  },
  previewLabel: {
    fontFamily: "Kanit-Regular",
    fontSize: 10,
    letterSpacing: 3,
    color: COLORS.textSub,
    marginBottom: 8,
  },
  previewAmountRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  previewCurrency: {
    fontFamily: "Kanit-Regular",
    fontSize: 20,
    color: COLORS.accent,
    marginTop: 8,
    marginRight: 4,
  },
  previewAmount: {
    fontFamily: "Kanit-Bold",
    fontSize: 48,
    color: COLORS.accent,
    letterSpacing: -1,
    lineHeight: 56,
  },
  previewNote: {
    fontFamily: "Kanit-Regular",
    fontSize: 13,
    color: COLORS.textMid,
    marginTop: 8,
    fontStyle: "italic",
  },
  previewNotePlaceholder: {
    fontFamily: "Kanit-Regular",
    fontSize: 12,
    color: COLORS.textSub,
    marginTop: 8,
  },
  // corner decorations
  cornerMark: {
    position: "absolute",
    width: 12,
    height: 12,
    borderColor: COLORS.accentMid,
  },
  cornerTL: { top: 10, left: 10, borderTopWidth: 1.5, borderLeftWidth: 1.5 },
  cornerTR: { top: 10, right: 10, borderTopWidth: 1.5, borderRightWidth: 1.5 },
  cornerBL: {
    bottom: 10,
    left: 10,
    borderBottomWidth: 1.5,
    borderLeftWidth: 1.5,
  },
  cornerBR: {
    bottom: 10,
    right: 10,
    borderBottomWidth: 1.5,
    borderRightWidth: 1.5,
  },

  /* ── FORM ── */
  formSection: {
    paddingHorizontal: 20,
    paddingTop: 28,
  },
  fieldGroup: {
    marginBottom: 22,
  },
  fieldLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },
  fieldIndex: {
    fontFamily: "Kanit-Regular",
    fontSize: 10,
    color: COLORS.accent,
    letterSpacing: 1,
    opacity: 0.7,
  },
  fieldLabel: {
    fontFamily: "Kanit-Regular",
    fontSize: 12,
    color: COLORS.textMid,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    paddingHorizontal: 16,
    height: 54,
    position: "relative",
    overflow: "hidden",
  },
  inputBoxActive: {
    borderColor: COLORS.accent + "60",
    backgroundColor: "#0D1F17",
  },
  inputActiveLine: {
    position: "absolute",
    bottom: 0,
    left: 16,
    right: 16,
    height: 1.5,
    backgroundColor: COLORS.accent,
    borderRadius: 1,
  },
  currencyPrefix: {
    fontFamily: "Kanit-Regular",
    fontSize: 18,
    color: COLORS.accent,
    marginRight: 8,
    opacity: 0.8,
  },
  input: {
    flex: 1,
    fontFamily: "Kanit-Regular",
    fontSize: 15,
    color: COLORS.text,
    padding: 0,
    height: 54,
  },
  inputAmount: {
    fontSize: 18,
    fontFamily: "Kanit-Bold",
    letterSpacing: 0.5,
  },

  /* ── DIVIDER ── */
  divider: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.lineColor,
  },
  dividerLabel: {
    fontFamily: "Kanit-Regular",
    fontSize: 10,
    letterSpacing: 3,
    color: COLORS.textSub,
  },

  /* ── SUBMIT ── */
  submitBtn: {
    borderRadius: 16,
    overflow: "hidden",
    position: "relative",
  },
  submitBtnInner: {
    backgroundColor: COLORS.accent,
    height: 56,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    borderRadius: 16,
  },
  submitBtnText: {
    fontFamily: "Kanit-Bold",
    fontSize: 16,
    color: COLORS.bg,
    letterSpacing: 0.5,
  },
  submitBtnArrow: {
    fontFamily: "Kanit-Bold",
    fontSize: 18,
    color: COLORS.bg,
    marginTop: 1,
  },
  submitBtnGlow: {
    position: "absolute",
    bottom: -8,
    left: "20%",
    right: "20%",
    height: 16,
    backgroundColor: COLORS.accentGlow,
    borderRadius: 8,
  },

  footerNote: {
    fontFamily: "Kanit-Regular",
    fontSize: 11,
    color: COLORS.textSub,
    textAlign: "center",
    marginTop: 16,
    letterSpacing: 0.3,
  },
});
