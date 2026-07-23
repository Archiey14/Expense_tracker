import React, { useState } from "react";
import Input from "../inputs/Input";
import EmojiPickerPopup from "../inputs/EmojiPickerPopup";

// type: "income" | "expense"
// initialValues (optional): { icon, category, source, amount, date } — pass this to edit an existing transaction
const AddTransactionForm = ({ type, onAddTransaction, initialValues }) => {
  const isEditing = Boolean(initialValues);

  const [icon, setIcon] = useState(initialValues?.icon || "");
  const [label, setLabel] = useState(
    (type === "expense" ? initialValues?.category : initialValues?.source) || ""
  ); // category (expense) or source (income)
  const [amount, setAmount] = useState(initialValues?.amount ?? "");
  const [date, setDate] = useState(
    initialValues?.date ? initialValues.date.slice(0, 10) : ""
  );
  const [error, setError] = useState("");

  const labelText = type === "expense" ? "Category" : "Source";
  const labelPlaceholder = type === "expense" ? "e.g. Groceries" : "e.g. Salary";

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!label.trim()) {
      setError(`Please enter a ${labelText.toLowerCase()}`);
      return;
    }
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      setError("Please enter a valid amount greater than 0");
      return;
    }
    if (!date) {
      setError("Please select a date");
      return;
    }

    setError("");

    onAddTransaction({
      type,
      icon,
      amount: Number(amount),
      date,
      ...(type === "expense" ? { category: label.trim() } : { source: label.trim() }),
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <EmojiPickerPopup icon={icon} onSelect={setIcon} />

      <Input
        value={label}
        onChange={({ target }) => setLabel(target.value)}
        label={labelText}
        placeholder={labelPlaceholder}
        type="text"
      />

      <Input
        value={amount}
        onChange={({ target }) => setAmount(target.value)}
        label="Amount (₹)"
        placeholder="0.00"
        type="number"
      />

      <Input
        value={date}
        onChange={({ target }) => setDate(target.value)}
        label="Date"
        placeholder=""
        type="date"
      />

      {error && <p className="text-red-500 text-xs mt-2">{error}</p>}

      <div className="mt-6">
        <button type="submit" className="btn-primary">
          {isEditing
            ? "Save Changes"
            : type === "expense"
            ? "Add Expense"
            : "Add Income"}
        </button>
      </div>
    </form>
  );
};

export default AddTransactionForm;
