const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2026-06-28" -> "28 Jun 2026" (parsed manually, so no timezone shift)
export const formatDate = (value: string): string => {
  const [year, month, day] = value.split("T")[0].split("-").map(Number);
  return `${day} ${months[month - 1]} ${year}`;
};

// "09:30:00" -> "9:30 AM"
export const formatTime = (value: string): string => {
  const [hour, minute] = value.split(":").map(Number);
  const suffix = hour >= 12 ? "PM" : "AM";
  return `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${suffix}`;
};

// 500 -> "₹500"
export const formatMoney = (amount: number): string =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);

// Date -> "2026-06-28" (local date, what the API expects)
export const toDateString = (date: Date): string => {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
};

export const getGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
};