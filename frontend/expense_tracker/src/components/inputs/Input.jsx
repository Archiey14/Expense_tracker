import React, { useState } from 'react'
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa6'

const Input = ({ value, onChange, placeholder, label, type }) => {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className='flex flex-col gap-1.5'>
      <label className='text-xs font-medium text-gray-500 uppercase tracking-wider'>
        {label}
      </label>

      <div className='flex items-center border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 focus-within:border-violet-400 focus-within:bg-white transition-all'>
        <input
          type={type === 'password' ? (showPassword ? 'text' : 'password') : type}
          placeholder={placeholder}
          className='w-full bg-transparent outline-none text-sm text-gray-800 placeholder:text-gray-300'
          value={value}
          onChange={(e) => onChange(e)}
        />

        {type === 'password' && (
          showPassword ? (
            <FaRegEye
              size={18}
              className='text-violet-400 cursor-pointer shrink-0'
              onClick={() => setShowPassword(false)}
            />
          ) : (
            <FaRegEyeSlash
              size={18}
              className='text-gray-300 cursor-pointer shrink-0'
              onClick={() => setShowPassword(true)}
            />
          )
        )}
      </div>
    </div>
  )
}

export default Input
