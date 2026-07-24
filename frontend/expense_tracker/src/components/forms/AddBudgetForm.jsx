import React, { useEffect, useState } from "react";
import Input from "../inputs/Input";
import TagInput from "../inputs/TagInput";
import { getCategories } from "../../services/transactionService";

/**
 * Form inside the Set/Edit Budget modal.
 * Lets the user pick a category (with suggestions drawn from past expenses),
 * set a monthly limit, and save the budget.
 * @param {Function} props.onSave          - Called with the budget payload on submit
 * @param {Object}   [props.initialValues] - Pre-fills the form when editing an existing budget:
 *   { _id, category, limit, icon }
 */
const AddBudgetForm = ({ onSave, initialValues }) => {
  const isEditing = Boolean(initialValues);

  const [category, setCategory] = useState(initialValues?.category || "");
  const [limit, setLimit] = useState(initialValues?.limit ?? "");
  const [icon, setIcon] = useState(initialValues?.icon || null);
  const [error, setError] = useState("");
  const [categoryOptions, setCategoryOptions] = useState([]);

  /**
   * Loads previously used expense categories to suggest as tags, so budgets
   * line up with categories the user is already using instead of introducing
   * yet another spelling of "Food". Skipped while editing an existing budget.
   */
  useEffect(() => {
    if (isEditing) return; // no point suggesting once they're editing an existing one

    const fetchOptions = async () => {
      try {
        const data = await getCategories("expense");
        setCategoryOptions(data);
      } catch (error) {
        console.error("Failed to load expense categories:", error);
      }
    };
    fetchOptions();
  }, [isEditing]);

  /**
   * Updates the category field. Typing a fresh category name shouldn't keep
   * a previously picked tag's icon attached — only an explicit selection
   * from the dropdown should set it.
   * @param {string} val - New category text
   */
  const handleCategoryChange = (val) => {
    setCategory(val);
    setIcon(null);
  };

  /**
   * Validates the form and calls onSave with the final budget payload.
   * @param {Event} e - Form submit event
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!category.trim()) {
      setError("Please enter a category");
      return;
    }
    if (!limit || isNaN(limit) || Number(limit) <= 0) {
      setError("Please enter a monthly limit greater than 0");
      return;
    }

    setError("");
    onSave({
      id: initialValues?._id,
      category: category.trim(),
      limit: Number(limit),
      icon,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <TagInput
        value={category}
        onChange={handleCategoryChange}
        onSelectOption={(opt) => setIcon(opt.icon || null)}
        label="Category"
        placeholder="e.g. Food"
        options={categoryOptions}
      />

      <Input
        value={limit}
        onChange={({ target }) => setLimit(target.value)}
        label="Monthly Limit (₹)"
        placeholder="5000"
        type="number"
      />

      {error && <p className="text-red-500 text-xs mt-2">{error}</p>}

      <div className="mt-6">
        <button type="submit" className="btn-primary">
          {isEditing ? "Save Changes" : "Set Budget"}
        </button>
      </div>
    </form>
  );
};

export default AddBudgetForm;
