import React from 'react'

const AuthLayout = ({ children }) => {
  return (
    <div className='min-h-screen flex items-center justify-center bg-slate-50 px-4'>
      <div className='w-full max-w-md'>
        
        {/* Brand */}
        <div className='mb-8'>
          <h1 className='text-lg font-semibold text-gray-800'>Expense Tracker</h1>
          <p className='text-sm text-gray-400 mt-1'>Manage your money simply.</p>
        </div>

        {/* Form card */}
        <div className='bg-white rounded-xl border border-gray-200 px-8 py-8 shadow-sm'>
          {children}
        </div>

      </div>
    </div>
  )
}

export default AuthLayout
