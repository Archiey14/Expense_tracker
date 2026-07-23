import React, { useRef, useState } from 'react'
import { LuUser, LuUpload, LuTrash } from 'react-icons/lu'

/**
 * Circular profile photo picker with preview.
 * Click the camera/upload icon to choose an image; a trash icon appears
 * once a photo is selected so the user can remove it.
 * @param {Object} props
 * @param {File|null} props.image - Currently selected image file (or null)
 * @param {Function} props.setImage - Setter to update the selected image file
 */
const ProfilePhotoSelector = ({ image, setImage, existingPhotoUrl }) => {
  const inputRef = useRef(null)
  // Seed the preview from an existing server photo when provided
  const [previewUrl, setPreviewUrl] = useState(existingPhotoUrl || null)

  /**
   * Handles the file input's change event when a user picks an image
   * @param {Event} e - The file input change event
   */
  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (!file) return

    setImage(file)
    setPreviewUrl(URL.createObjectURL(file))
  }

  /**
   * Clears the currently selected image
   */
  const handleRemoveImage = () => {
    setImage(null)
    setPreviewUrl(null) // clears both new pick and existing photo
  }

  /**
   * Opens the hidden file input when the user clicks the avatar/upload icon
   */
  const onChooseFile = () => {
    inputRef.current.click()
  }

  return (
    <div className="flex justify-center mb-6">
      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        onChange={handleImageChange}
        className="hidden"
      />

      {!previewUrl ? (
        <div
          onClick={onChooseFile}
          className="w-20 h-20 flex items-center justify-center bg-purple-100 border-2 border-purple-300 rounded-full relative cursor-pointer hover:bg-purple-200 transition-colors"
        >
          <LuUser className="text-4xl text-purple-600" />

          <div className="w-8 h-8 flex items-center justify-center bg-primary text-white rounded-full absolute -bottom-1 -right-1 shadow-md border-2 border-white">
            <LuUpload size={15} />
          </div>
        </div>
      ) : (
        <div className="relative w-24 h-24 flex items-center justify-center bg-slate-100 rounded-full">
          <img
            src={previewUrl}
            alt="Profile preview"
            onClick={onChooseFile}
            className="w-20 h-20 rounded-full object-cover cursor-pointer"
          />

          <button
            type="button"
            onClick={handleRemoveImage}
            className="w-9 h-9 flex items-center justify-center bg-red-500 text-white rounded-full absolute bottom-0 right-0 cursor-pointer shadow-md border-2 border-white"
          >
            <LuTrash size={18} />
          </button>
        </div>
      )}
    </div>
  )
}

export default ProfilePhotoSelector