import React, { useState } from "react";
import EmojiPicker from "emoji-picker-react";
import { LuImage, LuX } from "react-icons/lu";

const EmojiPickerPopup = ({ icon, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleEmojiClick = (emojiData) => {
    onSelect(emojiData.emoji);
    setIsOpen(false);
  };

  return (
    <div className="flex flex-col mb-4">
      <div className="flex items-center gap-4">
        <div
          onClick={() => setIsOpen(true)}
          className="w-12 h-12 flex items-center justify-center text-2xl bg-purple-50 rounded-lg cursor-pointer border border-purple-100"
        >
          {icon ? <span>{icon}</span> : <LuImage className="text-purple-500" />}
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="text-sm text-primary font-medium hover:text-violet-700"
        >
          {icon ? "Change icon" : "Pick icon"}
        </button>
      </div>

      {isOpen && (
        <div className="relative">
          <div className="absolute z-20 top-2">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="absolute -top-2 -right-2 z-30 w-7 h-7 flex items-center justify-center bg-white rounded-full shadow border border-gray-200 text-gray-500 hover:text-gray-800"
            >
              <LuX size={14} />
            </button>
            <EmojiPicker open={isOpen} onEmojiClick={handleEmojiClick} />
          </div>
        </div>
      )}
    </div>
  );
};

export default EmojiPickerPopup;

