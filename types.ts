// ล้างของเก่าออกหมดแล้ว เอาเฉพาะที่ตรงกับตารางใหม่ล่าสุด
export interface Transaction {
  id: number; // รหัสธุรกรรม (int8)
  created_at: string; // วันเวลาที่สร้างในระบบ (timestamptz)
  note: string; // รายละเอียด/ชื่อรายการ (text)
  amount: number; // จำนวนเงิน (numeric)
  date: string; // วันที่เกิดรายการ YYYY-MM-DD (date)
  type: "income" | "expense"; // ประเภทรายการ เก็บเป็นตัวหนังสือตรงๆ ตามที่ตารางกำหนด
}
