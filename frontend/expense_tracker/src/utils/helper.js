export const validateEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email);

export const validatePassword = (password) =>
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);

export const addThousandsSeparator = (num) => {
  if (num == null || isNaN(num)) return "";
  const [int, dec] = num.toString().split(".");
  const formatted = int.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return dec ? `${formatted}.${dec}` : formatted;
};

export const notifyOverBudgets = (budgets, toast) => {
  budgets
    .filter((b) => b.status === "over")
    .forEach((b) => {
      toast.error(
        `${b.category}: ₹${addThousandsSeparator(Math.abs(b.remaining))} over budget this month`,
        { icon: "⚠️", duration: 5000 }
      );
    });
};
