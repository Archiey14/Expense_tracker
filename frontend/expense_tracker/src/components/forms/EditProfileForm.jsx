import React, { useState } from "react";
import Input from "../inputs/Input";
import ProfilePhotoSelector from "../inputs/ProfilePhotoSelector";
import { updateProfile } from "../../services/authService";
import { BASE_URL } from "../../utils/apiPaths";

/**
 * Form inside the Edit Profile modal.
 * Lets the user update their name, email, and profile photo.
 * On success, calls onSave with the updated user object so the
 * sidebar can update immediately without a page reload.
 * @param {Object}   props.user     - Current user object from context
 * @param {Function} props.onSave   - Called with updated user after a successful save
 * @param {Function} props.onCancel - Closes the modal without saving
 */
const EditProfileForm = ({ user, onSave, onCancel }) => {
  const [fullName, setFullName] = useState(user?.fullName || "");
  const [email, setEmail]       = useState(user?.email    || "");
  const [image, setImage]       = useState(null); // new File picked by the user, or null
  const [error, setError]       = useState("");
  const [saving, setSaving]     = useState(false);

  /**
   * Submits the updated profile to the API.
   * @param {Event} e - Form submit event
   */
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!fullName.trim()) {
      setError("Name cannot be empty")
      return
    }

    setSaving(true)
    setError("")

    try {
      const formData = new FormData()
      formData.append("fullName", fullName.trim())
      formData.append("email", email.trim())
      if (image) formData.append("profilePic", image)

      const updatedUser = await updateProfile(formData)
      onSave(updatedUser)
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to update profile")
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Pre-fill the picker with the current server photo */}
      <ProfilePhotoSelector
        image={image}
        setImage={setImage}
        existingPhotoUrl={
          user?.profileImageUrl ? `${BASE_URL}${user.profileImageUrl}` : null
        }
      />

      <div className="flex flex-col gap-4">
        <Input
          label="Full Name"
          placeholder="Your name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          type="text"
        />
        <Input
          label="Email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
        />
      </div>

      {error && <p className="text-red-500 text-xs mt-3">{error}</p>}

      <div className="flex gap-3 mt-6">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving}
          className="flex-1 btn-primary disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save Changes"}
        </button>
      </div>
    </form>
  )
}

export default EditProfileForm
