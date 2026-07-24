// basic email format check — not trying to be exhaustive, just catch obvious typos
export const validateEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email);

// password must have at least one of each: lowercase, uppercase, digit, special char
export const validatePassword = (password) =>
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);

// turns 12000 into "12,000" — used everywhere we display a rupee amount
export const addThousandsSeparator = (num) => {
  if (num == null || isNaN(num)) return "";
  const [int, dec] = num.toString().split(".");
  const formatted = int.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return dec ? `${formatted}.${dec}` : formatted;
};

// fires one toast per over-budget category
// called on the Budgets page only — not the dashboard — so it doesn't pop up on every page load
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

// converts whatever transactions are currently on screen to a CSV and
// triggers a browser download — no library needed, plain JS does the job
export const exportToCSV = (transactions, filename = "transactions.csv") => {
  if (!transactions || transactions.length === 0) return;

  const headers = ["Date", "Type", "Category / Source", "Amount (₹)"];

  const rows = transactions.map((t) => [
    t.date ? new Date(t.date).toLocaleDateString("en-IN") : "",
    t.type || "",
    // income entries use "source", expense entries use "category"
    (t.type === "expense" ? t.category : t.source) || "",
    t.amount ?? "",
  ]);

  // wrap each cell in quotes so commas inside values don't break the CSV
  const csvContent = [headers, ...rows]
    .map((row) =>
      row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
    )
    .join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  // clean up the object URL after the download kicks off
  URL.revokeObjectURL(url);
};
