import React from "react";
import { LuSearch, LuDownload } from "react-icons/lu";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const TransactionFilters = ({
  search,
  onSearchChange,
  month,
  onMonthChange,
  year,
  onYearChange,
  onExport,
  searchPlaceholder = "Search by name",
}) => {
  const hasActiveFilters = search || month || year;

  const clearFilters = () => {
    onSearchChange("");
    onMonthChange("");
    onYearChange("");
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 mt-4">

      {/* Search */}
      <div className="flex items-center flex-1 border border-gray-200 rounded-xl px-3.5 py-2.5 bg-gray-50 focus-within:border-violet-400 focus-within:bg-white transition-all">
        <LuSearch className="text-gray-400 mr-2 shrink-0" size={16} />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          className="w-full bg-transparent outline-none text-sm text-gray-800 placeholder:text-gray-300"
        />
      </div>

      {/* Month */}
      <select
        value={month}
        onChange={(e) => onMonthChange(e.target.value)}
        className="border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50 text-sm text-gray-700 outline-none focus:border-violet-400 cursor-pointer"
      >
        <option value="">All Months</option>
        {MONTHS.map((m, i) => (
          <option key={m} value={i + 1}>{m}</option>
        ))}
      </select>

      {/* Year */}
      <input
        type="number"
        value={year}
        onChange={(e) => onYearChange(e.target.value)}
        placeholder="Year"
        className="w-24 border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50 text-sm text-gray-700 outline-none placeholder:text-gray-300 focus:border-violet-400"
      />

      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearFilters}
          className="text-xs text-violet-600 hover:text-violet-700 whitespace-nowrap px-1"
        >
          Clear filters
        </button>
      )}

      {/* Export CSV */}
      {onExport && (
        <button
          type="button"
          onClick={onExport}
          className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-violet-200 bg-violet-50 text-violet-700 text-sm font-medium hover:bg-violet-100 transition-colors whitespace-nowrap"
        >
          <LuDownload size={15} />
          Export CSV
        </button>
      )}

    </div>
  );
};

export default TransactionFilters;
