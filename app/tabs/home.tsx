import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient"; // ✨ นำเข้า Gradient เพิ่มความหรูหรา
import { useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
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

// 🎨 ซิงค์พาเลทสีให้ ดุดัน เรียบหรู (Cyber Slate & Emerald Neon)
const COLORS = {
  background: "#020617", // Slate 950 (ดำลึกพิเศษ)
  cardBg: "#0F172A", // Slate 900 (การ์ดยุคใหม่)
  accent: "#10B981", // Emerald 500 (เขียวนีออน)
  accentDark: "#047857", // Emerald 700
  textMain: "#F8FAFC", // Slate 50 (ขาวนวลพรีเมียม)
  textMuted: "#64748B", // Slate 500 (เทาคมเข้ม)
  income: "#10B981", // เขียวรายรับ
  expense: "#FB7185", // ชมพู/แดงรายจ่าย
  white: "#FFFFFF",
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
      <StatusBar barStyle="light-content" backgroundColor={COLORS.cardBg} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* 🌌 เปลี่ยนจาก View ธรรมดาเป็น LinearGradient เพิ่มความพรีเมียมลึกซึ้ง */}
        <LinearGradient
          colors={[COLORS.cardBg, COLORS.background]}
          style={styles.header}
        >
          <View style={styles.profileRow}>
            <View>
              <Text style={styles.welcomeText}>สวัสดี,</Text>
              <Text style={styles.nameText}>Peerapol Thuphoom</Text>
            </View>
            {/* วงแหวนเรืองแสงรอบอวตารโปรไฟล์ */}
            <View style={styles.avatarGlow}>
              <Image
                source={require("../../assets/images/profile.jpg")}
                style={styles.avatar}
              />
            </View>
          </View>

          {/* 💳 Main Balance Card แบบ Cyber Luxury */}
          <View style={styles.mainCard}>
            <Text style={styles.cardLabel}>ยอดเงินคงเหลือทั้งหมด</Text>
            <Text style={styles.cardBalance}>฿ {balance.toLocaleString()}</Text>

            <View style={styles.cardStats}>
              <View style={styles.statBox}>
                <View
                  style={[styles.dot, { backgroundColor: COLORS.income }]}
                />
                <View>
                  <Text style={styles.statLabel}>รายรับ</Text>
                  <Text style={styles.statAmount}>
                    ฿{totalIncome.toLocaleString()}
                  </Text>
                </View>
              </View>
              <View style={styles.line} />
              <View style={styles.statBox}>
                <View
                  style={[styles.dot, { backgroundColor: COLORS.expense }]}
                />
                <View>
                  <Text style={styles.statLabel}>รายจ่าย</Text>
                  <Text style={styles.statAmount}>
                    ฿{totalExpense.toLocaleString()}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </LinearGradient>

        {/* 🗓️ Transactions List Section */}
        <View style={styles.listSection}>
          <View style={styles.listHeader}>
            <Text style={styles.listTitle}>รายการล่าสุด</Text>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={fetchTransactions}
              style={styles.refreshButton}
            >
              <Feather name="refresh-cw" size={16} color={COLORS.accent} />
            </TouchableOpacity>
          </View>

          {loading ? (
            <ActivityIndicator
              color={COLORS.accent}
              style={{ marginTop: 50 }}
            />
          ) : transactions.length === 0 ? (
            <View style={styles.emptyBox}>
              <Feather name="inbox" size={48} color={COLORS.cardBg} />
              <Text style={styles.emptyText}>ยังไม่มีข้อมูลบันทึก</Text>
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
                            ? "rgba(16,185,129,0.08)"
                            : "rgba(251,113,133,0.08)",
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
    backgroundColor: COLORS.background,
  },
  header: {
    padding: 25,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    paddingBottom: 115,
    marginBottom: 20,
    paddingTop: 20,
  },
  profileRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 35,
    marginTop: 10,
  },
  welcomeText: {
    color: COLORS.textMuted,
    fontSize: 14,
    fontFamily: "Kanit-Regular",
    letterSpacing: 0.2,
  },
  nameText: {
    color: COLORS.textMain,
    fontSize: 20,
    fontFamily: "Kanit-Bold",
    marginTop: 2,
    letterSpacing: 0.3,
  },
  avatarGlow: {
    // เอฟเฟกต์แสงออร่าสีเขียวรอบรูปโปรไฟล์
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: COLORS.accent,
  },
  mainCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 24,
    padding: 24,
    position: "absolute",
    bottom: -85,
    left: 20,
    right: 20,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.15)", // เส้นขอบนีออนบางๆ ดูไฮเทค
    // มิติเงาคมเข้มลอยเด่นขึ้นมา
    elevation: 12,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
  },
  cardLabel: {
    color: COLORS.textMuted,
    textAlign: "center",
    fontSize: 13,
    fontFamily: "Kanit-Regular",
    letterSpacing: 0.3,
  },
  cardBalance: {
    color: COLORS.textMain,
    textAlign: "center",
    fontSize: 34,
    fontFamily: "Kanit-Bold",
    marginVertical: 8,
    letterSpacing: 0.5,
  },
  cardStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
    borderTopWidth: 1,
    borderTopColor: "rgba(148, 163, 184, 0.08)",
    paddingTop: 18,
  },
  statBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flex: 1,
    justifyContent: "center",
  },
  dot: { width: 8, height: 8, borderRadius: 4 },
  statLabel: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontFamily: "Kanit-Regular",
  },
  statAmount: {
    color: COLORS.textMain,
    fontSize: 16,
    fontFamily: "Kanit-Bold",
    marginTop: 1,
  },
  line: { width: 1, height: 28, backgroundColor: "rgba(148,163,184,0.1)" },
  listSection: {
    marginTop: 95,
    paddingHorizontal: 22,
  },
  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 18,
    alignItems: "center",
  },
  listTitle: {
    color: COLORS.textMain,
    fontSize: 18,
    fontFamily: "Kanit-Bold",
    letterSpacing: 0.3,
  },
  refreshButton: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "rgba(16, 185, 129, 0.08)",
    justifyContent: "center",
    alignItems: "center",
  },
  itemCard: {
    backgroundColor: COLORS.cardBg,
    padding: 16,
    borderRadius: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.02)", // เงาตัดขอบเบาๆ
  },
  itemLeft: { flexDirection: "row", alignItems: "center", gap: 14 },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  itemNote: {
    color: COLORS.textMain,
    fontSize: 15,
    fontFamily: "Kanit-Medium",
  },
  itemDate: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontFamily: "Kanit-Regular",
    marginTop: 2,
  },
  itemAmount: { fontSize: 16, fontFamily: "Kanit-Bold" },
  emptyBox: { alignItems: "center", marginTop: 60, opacity: 0.4 },
  emptyText: {
    color: COLORS.textMuted,
    marginTop: 10,
    fontFamily: "Kanit-Regular",
  },
});
