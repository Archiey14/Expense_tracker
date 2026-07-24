/**
 * Checks whether a string is a plausible email address.
 * Not trying to be exhaustive, just catches obvious typos.
 * @param {string} email - The email string to validate
 * @returns {boolean} True if the string looks like a valid email
 */
export const validateEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email);

/**
 * Checks whether a password meets the minimum strength requirements:
 * at least 8 characters with one lowercase letter, one uppercase letter,
 * one digit, and one special character (@$!%*?&).
 * @param {string} password - The password string to validate
 * @returns {boolean} True if the password meets all requirements
 */
export const validatePassword = (password) =>
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);

/**
 * Formats a number with comma thousands separators, e.g. 12000 -> "12,000".
 * Used anywhere a rupee amount is displayed.
 * @param {number} num - The number to format
 * @returns {string} The formatted number, or an empty string if num is not a valid number
 */
export const addThousandsSeparator = (num) => {
  if (num == null || isNaN(num)) return "";
  const [int, dec] = num.toString().split(".");
  const formatted = int.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return dec ? `${formatted}.${dec}` : formatted;
};

/**
 * Fires one error toast per over-budget category.
 * Intended to be called on the Budgets page only (not the dashboard),
 * so it doesn't pop up on every page load.
 * @param {Array} budgets - Array of budget objects, each with `status`, `category`, and `remaining`
 * @param {Object} toast - The react-hot-toast instance used to display the notifications
 */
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

/**
 * Converts an array of transactions currently on screen into a CSV file
 * and triggers a browser download. No library needed, plain JS does the job.
 * @param {Array} transactions - Array of transaction objects to export
 * @param {string} [filename="transactions.csv"] - Name of the downloaded file
 */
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
