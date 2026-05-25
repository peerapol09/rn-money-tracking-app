import { Feather } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { supabase } from "../../services/supabase";

// 🎨 ซิงค์ชุดสีจากหน้า IncomeScreen เพื่อความดุดันและสมบูรณ์แบบ
const COLORS = {
  bg: "#050A0E",
  surface: "#0D1117",
  card: "#111827",
  cardBorder: "#1F2937",
  accent: "#00FFA3", // Neon Emerald
  accentDim: "#00FFA315",
  accentGlow: "#00FFA340",
  accentMid: "#00E090",
  text: "#F0FDF4",
  textSub: "#6B7280",
  textMid: "#9CA3AF",
  white: "#FFFFFF",
  lineColor: "#1F2937",
  income: "#00FFA3",
  expense: "#FF4D6D", // Danger / Expense color
};

interface TransactionItem {
  id: number;
  note: string;
  amount: number;
  date: string;
  type: string;
}

export default function HomeScreen() {
  const [loading, setLoading] = useState<boolean>(true);
  const [transactions, setTransactions] = useState<TransactionItem[]>([]);
  const [balance, setBalance] = useState<number>(0);
  const [totalIncome, setTotalIncome] = useState<number>(0);
  const [totalExpense, setTotalExpense] = useState<number>(0);
  const [currentDateLabel, setCurrentDateLabel] = useState<string>("");

  // ดึงวันที่ภาษาไทยแบบเดียวกับหน้า Income เพื่อใช้ใน Header
  useEffect(() => {
    const today = new Date();
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    setCurrentDateLabel(today.toLocaleDateString("th-TH", options));
  }, []);

  const calculateFinancials = useCallback((data: TransactionItem[]) => {
    const incomeSum = data
      .filter((i) => i.type === "income")
      .reduce((s, i) => s + Number(i.amount), 0);

    const expenseSum = data
      .filter((i) => i.type === "expense")
      .reduce((s, i) => s + Number(i.amount), 0);

    setTotalIncome(incomeSum);
    setTotalExpense(expenseSum);
    setBalance(incomeSum - expenseSum);
  }, []);

  const fetchTransactions = useCallback(async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("transactions")
        .select("*")
        .order("date", { ascending: false })
        .order("id", { ascending: false });

      if (error) throw error;
      if (data) {
        const typedData = data as TransactionItem[];
        setTransactions(typedData);
        calculateFinancials(typedData);
      }
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  }, [calculateFinancials]);

  useFocusEffect(
    useCallback(() => {
      fetchTransactions();
    }, [fetchTransactions]),
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* ═══ HEADER (ถอดดีไซน์จาก IncomeScreen มาทั้งหมด) ═══ */}
        <View style={styles.header}>
          {/* Decorative lines */}
          <View style={styles.headerLineTop} />
          <View style={styles.headerLineAccent} />

          <View style={styles.headerInner}>
            <View>
              <View style={styles.badgeRow}>
                <View style={styles.dot} />
                <Text style={styles.badgeText}>WALLET DASHBOARD</Text>
              </View>
              <Text style={styles.headerName}>Peerapol Thuphoom</Text>
              <Text style={styles.headerDate}>{currentDateLabel}</Text>
            </View>

            {/* Avatar Profile พร้อมวงแหวน และ Status ไฟสีเขียว */}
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

          {/* 💳 MAIN CARD: ยอดเงินคงเหลือทั้งหมด (เพิ่มลูกเล่นเหลี่ยม Corner Mark ให้เข้าเซ็ตกัน) */}
          <View style={styles.mainCard}>
            <View style={styles.previewGlow} />
            <Text style={styles.cardLabel}>NET BALANCE OVERVIEW</Text>
            <Text style={styles.cardBalance}>฿ {balance.toLocaleString()}</Text>

            <View style={styles.cardStats}>
              <View style={styles.statBox}>
                <View
                  style={[styles.statDot, { backgroundColor: COLORS.income }]}
                />
                <View>
                  <Text style={styles.statLabel}>รายรับ</Text>
                  <Text style={[styles.statAmount, { color: COLORS.income }]}>
                    ฿{totalIncome.toLocaleString()}
                  </Text>
                </View>
              </View>
              <View style={styles.line} />
              <View style={styles.statBox}>
                <View
                  style={[styles.statDot, { backgroundColor: COLORS.expense }]}
                />
                <View>
                  <Text style={styles.statLabel}>รายจ่าย</Text>
                  <Text style={[styles.statAmount, { color: COLORS.expense }]}>
                    ฿{totalExpense.toLocaleString()}
                  </Text>
                </View>
              </View>
            </View>

            {/* เพิ่มติ่งเหลี่ยม Tech-Corner ทั้ง 4 มุมให้เหมือนหน้าเงินเข้า */}
            <View style={[styles.cornerMark, styles.cornerTL]} />
            <View style={[styles.cornerMark, styles.cornerTR]} />
            <View style={[styles.cornerMark, styles.cornerBL]} />
            <View style={[styles.cornerMark, styles.cornerBR]} />
          </View>
        </View>

        {/* ═══ TRANSACTIONS LIST SECTION ═══ */}
        <View style={styles.listSection}>
          <View style={styles.listHeader}>
            <Text style={styles.listTitle}>TRANSACTIONS</Text>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={fetchTransactions}
              style={styles.refreshButton}
            >
              <Feather name="refresh-cw" size={14} color={COLORS.accent} />
            </TouchableOpacity>
          </View>

          {loading ? (
            <ActivityIndicator
              color={COLORS.accent}
              style={{ marginTop: 50 }}
            />
          ) : transactions.length === 0 ? (
            <View style={styles.emptyBox}>
              <Feather
                name="inbox"
                size={44}
                color={styles.itemCard.backgroundColor}
              />
              <Text style={styles.emptyText}>ยังไม่มีข้อมูลบันทึกในระบบ</Text>
            </View>
          ) : (
            transactions.map((item) => (
              <View key={item.id} style={styles.itemCard}>
                <View style={styles.itemLeft}>
                  <View
                    style={[
                      styles.iconBox,
                      {
                        backgroundColor:
                          item.type === "income"
                            ? "rgba(0, 255, 163, 0.06)"
                            : "rgba(255, 77, 109, 0.06)",
                        borderColor:
                          item.type === "income"
                            ? "rgba(0, 255, 163, 0.15)"
                            : "rgba(255, 77, 109, 0.15)",
                        borderWidth: 1,
                      },
                    ]}
                  >
                    <Feather
                      name={
                        item.type === "income"
                          ? "arrow-down-left"
                          : "arrow-up-right"
                      }
                      size={18}
                      color={
                        item.type === "income" ? COLORS.income : COLORS.expense
                      }
                    />
                  </View>
                  <View>
                    <Text style={styles.itemNote}>{item.note || "ทั่วไป"}</Text>
                    <Text style={styles.itemDate}>{item.date}</Text>
                  </View>
                </View>
                <Text
                  style={[
                    styles.itemAmount,
                    {
                      color:
                        item.type === "income" ? COLORS.income : COLORS.expense,
                    },
                  ]}
                >
                  {item.type === "income" ? "+" : "-"}{" "}
                  {Number(item.amount).toLocaleString()}
                </Text>
              </View>
            ))
          )}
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
  /* ── HEADER STYLE (จาก IncomeScreen) ── */
  header: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 10, // เผื่อพื้นที่ด้านล่างให้การ์ดลอยลงมาทับพอดี
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    overflow: "hidden",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lineColor,
    position: "relative",
  },
  headerLineTop: {
    position: "absolute",
    left: 0,
    right: 0,
    height: 10,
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
    marginTop: 15,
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

  /* ── MAIN OVERVIEW CARD ── */
  mainCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.accentGlow,
    marginTop: 24,
    padding: 30,
    position: "relative",
    alignItems: "center",
    overflow: "hidden",
    elevation: 12,
    shadowColor: COLORS.accent,
    shadowOpacity: 0.15,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 8 },
  },
  previewGlow: {
    position: "absolute",
    top: -40,
    left: "50%",
    marginLeft: -80,
    width: 160,
    height: 120,
    borderRadius: 80,
    backgroundColor: COLORS.accentDim,
  },
  cardLabel: {
    fontFamily: "Kanit-Regular",
    fontSize: 10,
    letterSpacing: 2,
    color: COLORS.textSub,
    textAlign: "center",
    marginBottom: 4,
  },
  cardBalance: {
    color: COLORS.accent,
    textAlign: "center",
    fontSize: 34,
    fontFamily: "Kanit-Bold",
    marginBottom: 10,
    letterSpacing: 0.5,
  },
  cardStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.lineColor,
    paddingTop: 16,
  },
  statBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    justifyContent: "center",
  },
  statDot: {
    width: 7,
    height: 7,
    top: 8,
    borderRadius: 3.5,
  },
  statLabel: {
    color: COLORS.textSub,
    fontSize: 11,
    fontFamily: "Kanit-Regular",
  },
  statAmount: {
    fontSize: 15,
    fontFamily: "Kanit-Bold",
    marginTop: 1,
  },
  line: {
    width: 1,
    height: 26,
    backgroundColor: COLORS.lineColor,
  },

  /* ── TECH-CORNER MARKS ── */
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

  /* ── TRANSACTION LIST ── */
  listSection: {
    marginTop: 24, // เผื่อพื้นที่ให้การ์ดลอยลงมาทับพอดี
    paddingHorizontal: 22,
  },
  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    alignItems: "center",
  },
  listTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontFamily: "Kanit-Bold",
    letterSpacing: 1.5,
  },
  refreshButton: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.lineColor,
    justifyContent: "center",
    alignItems: "center",
  },
  itemCard: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.02)",
  },
  itemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  itemNote: {
    color: COLORS.text,
    fontSize: 15,
    fontFamily: "Kanit-Medium",
  },
  itemDate: {
    color: COLORS.textSub,
    fontSize: 11,
    fontFamily: "Kanit-Regular",
    marginTop: 2,
  },
  itemAmount: {
    fontSize: 16,
    fontFamily: "Kanit-Bold",
  },
  emptyBox: {
    alignItems: "center",
    marginTop: 60,
    opacity: 0.4,
  },
  emptyText: {
    color: COLORS.textSub,
    marginTop: 10,
    fontFamily: "Kanit-Regular",
    fontSize: 13,
  },
});
