import React from 'react'
import financeIllustration from '../../assets/images/finance-illustration.svg'

const AuthLayout = ({ children }) => {
  return (
    <div className='min-h-screen bg-slate-50 md:grid md:grid-cols-[minmax(0,1fr)_minmax(360px,40vw)]'>

      {/* Left: form */}
      <div className='flex min-h-screen w-full items-center justify-center px-4 py-10'>
        <div className='w-full max-w-md'>

          {/* Brand */}
          <div className='mb-8 animate-fade-up'>
            <div className='flex items-center gap-3 mb-2'>
              <div className='w-9 h-9 rounded-xl bg-violet-600 flex items-center justify-center shadow-md shadow-violet-200 shrink-0'>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 7H3C2.45 7 2 7.45 2 8V19C2 19.55 2.45 20 3 20H21C21.55 20 22 19.55 22 19V8C22 7.45 21.55 7 21 7Z" fill="white" fillOpacity="0.3"/>
                  <path d="M22 9H2V12H22V9Z" fill="white"/>
                  <path d="M7 15H5C4.45 15 4 15.45 4 16C4 16.55 4.45 17 5 17H7C7.55 17 8 16.55 8 16C8 15.45 7.55 15 7 15Z" fill="white"/>
                  <path d="M7 4H17C17.55 4 18 4.45 18 5C18 5.55 17.55 6 17 6H7C6.45 6 6 5.55 6 5C6 4.45 6.45 4 7 4Z" fill="white" fillOpacity="0.6"/>
                </svg>
              </div>
              <h1 className='text-2xl font-bold tracking-tight bg-gradient-to-r from-violet-700 via-purple-600 to-violet-500 bg-clip-text text-transparent'>
                Expense Tracker
              </h1>
            </div>
            <p className='text-sm text-gray-400 mt-1 ml-12 animate-fade-up delay-100'>
              Manage your money simply.
            </p>
          </div>

          {/* Form card */}
          <div className='bg-white rounded-lg border border-gray-200 px-8 py-8 shadow-sm animate-fade-in delay-200'>
            {children}
          </div>

        </div>
      </div>

      {/* Right: accent panel */}
      <div className='hidden min-h-screen flex-col items-center justify-center bg-violet-700 px-10 md:flex'>
        <div className='max-w-xs text-center animate-slide-right delay-300'>
          <h2 className='text-2xl text-white font-semibold mb-3 leading-snug'>
            Take control of<br />your finances
          </h2>
          <p className='text-violet-200 text-sm mb-10'>
            Track income and expenses, spot trends, and stay on top of your budget — all in one place.
          </p>
          <img
            src={financeIllustration}
            alt='Finance illustration'
            className='w-56 mx-auto animate-fade-up delay-500'
          />
        </div>
      </div>

    </div>
  )
}

export default AuthLayout
