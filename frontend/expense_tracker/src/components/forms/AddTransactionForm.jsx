import React, { useEffect, useState } from "react";
import Input from "../inputs/Input";
import TagInput from "../inputs/TagInput";
import EmojiPickerPopup from "../inputs/EmojiPickerPopup";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";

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
  const [tagOptions, setTagOptions] = useState([]);

  const labelText = type === "expense" ? "Category" : "Source";
  const labelPlaceholder = type === "expense" ? "e.g. Groceries" : "e.g. Salary";

  // Load the tags (categories/sources) this user has used before, so they
  // show up as suggestions instead of being retyped from scratch every time
  useEffect(() => {
    const fetchTagOptions = async () => {
      try {
        const response = await axiosInstance.get(API_PATHS.TRANSACTIONS.GET_CATEGORIES(type));
        setTagOptions(response.data || []);
      } catch (error) {
        console.error("Failed to load existing categories:", error);
      }
    };
    fetchTagOptions();
  }, [type]);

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

      <TagInput
        value={label}
        onChange={setLabel}
        label={labelText}
        placeholder={labelPlaceholder}
        options={tagOptions}
        onSelectOption={(option) => {
          // Bring back the icon that was used with this tag last time, but
          // don't clobber an icon the user has already picked manually
          if (option.icon && !icon) setIcon(option.icon);
        }}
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
