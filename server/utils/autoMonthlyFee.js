export const generateMonthlyFee = (student) => {
  const currentMonth = new Date().toLocaleString("default", { month: "long", year: "numeric" });
  if (!student.fees.some(f => f.month === currentMonth)) {
    student.fees.push({ month: currentMonth, status: "Pending" });
  }
};