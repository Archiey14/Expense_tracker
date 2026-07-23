import React, { useEffect, useRef, useState } from "react";

// A text input that behaves like a "tag" combobox for categories/sources:
// - Suggests tags the user has already used before, filtered as they type
// - Picking a suggestion also hands back its saved icon (see onSelectOption)
// - Typing something new just becomes a new tag next time they save it
const TagInput = ({ label, placeholder, value, onChange, options = [], onSelectOption }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const query = value.trim().toLowerCase();
  const filteredOptions = query
    ? options.filter((opt) => opt.name.toLowerCase().includes(query))
    : options;

  const hasExactMatch = options.some((opt) => opt.name.toLowerCase() === query);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option) => {
    onChange(option.name);
    if (onSelectOption) onSelectOption(option);
    setIsOpen(false);
  };

  const showDropdown = isOpen && (filteredOptions.length > 0 || query);

  return (
    <div className="flex flex-col gap-1.5 relative" ref={containerRef}>
      <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
        {label}
      </label>

      <div className="flex items-center border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 focus-within:border-violet-400 focus-within:bg-white transition-all">
        <input
          type="text"
          value={value}
          placeholder={placeholder}
          autoComplete="off"
          className="w-full bg-transparent outline-none text-sm text-gray-800 placeholder:text-gray-300"
          onChange={(e) => {
            onChange(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
        />
      </div>

      {showDropdown && (
        <div className="absolute top-full left-0 right-0 mt-1 z-20 bg-white border border-gray-200 rounded-xl shadow-lg max-h-48 overflow-y-auto">
          {filteredOptions.map((opt) => (
            <div
              key={opt.name}
              onClick={() => handleSelect(opt)}
              className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-violet-50 cursor-pointer"
            >
              <span className="text-base">{opt.icon || "🏷️"}</span>
              {opt.name}
            </div>
          ))}

          {filteredOptions.length === 0 && query && (
            <div className="px-4 py-2 text-xs text-gray-400">
              No matching tags yet
            </div>
          )}

          {query && !hasExactMatch && (
            <div
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2 px-4 py-2 text-sm text-violet-600 hover:bg-violet-50 cursor-pointer border-t border-gray-100"
            >
              + Add "{value.trim()}" as a new tag
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TagInput;
