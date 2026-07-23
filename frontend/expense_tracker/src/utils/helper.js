export const validateEmail = (email) =>{
   const regex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/
   return regex.test(email)
}

export const validatePassword = (password) => {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return regex.test(password);
};


export const addThousandsSeparator = (num) => {
  if (num == null || isNaN(num)) return "";

  const [integerPart, fractionalPart] = num.toString().split(".");
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  return fractionalPart
    ? `${formattedInteger}.${fractionalPart}`
    : formattedInteger;
};

// Fires one toast per category that's currently over budget, using the same
// "₹X over budget this month" wording shown on the budget progress card.
// Shared by the Dashboard and Budgets pages so the alert stays consistent
// wherever budgets are fetched.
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