import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import AuthLayout from '../../components/layouts/AuthLayout'
import Input from '../../components/inputs/Input'
import ProfilePhotoSelector from '../../components/inputs/ProfilePhotoSelector'
import { validateEmail, validatePassword } from '../../utils/helper'

const SignUp = () => {
  const [profilePic, setProfilePic] = useState(null)
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState(null)

  const navigate = useNavigate()

  /**
   * Handles the sign-up form submission
   * @param {Event} e - The form submit event
   */
  const handleSignUp = async (e) => {
    e.preventDefault()

    if (!fullName) {
      setError("Please enter your name")
      return
    }
    if (!email || !validateEmail(email)) {
      setError("Please enter a valid email address")
      return
    }
    if (!validatePassword(password)) {
      setError("Password must be at least 8 characters with 1 uppercase, 1 lowercase, 1 number, and 1 special character")
      return
    }

    setError(null)

    try{
      const formData = new FormData()
      formData.append("fullName",fullName)
      formData.append("email",email)
      formData.append("password",password)
      if (profilePic) {
        formData.append("profilePic", profilePic)
      }


      const response = await fetch("http://localhost:8000/api/auth/signup",{
        method:"POST",
        body:formData,
      })

      const data = await response.json()

      if(!response.ok){
        setError(data.message||"Something went wrong")
        return
      }

      localStorage.setItem("token",data.token)
      navigate("/dashboard")
    }catch(err){
      setError("Unable to connect to server")
    }
  }

  return (
    <AuthLayout>
      <div className="w-full max-w-md">
        <h3 className='text-2xl font-bold text-gray-900'>Create an account</h3>
        <p className='text-sm text-gray-400 mt-1.5 mb-8'>
          Start tracking your finances today
        </p>

        <form onSubmit={handleSignUp} className='space-y-5'>
          <ProfilePhotoSelector image={profilePic} setImage={setProfilePic} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              value={fullName}
              onChange={({ target }) => setFullName(target.value)}
              label="Full Name"
              placeholder='John Doe'
              type='text'
            />
            <Input
              value={email}
              onChange={({ target }) => setEmail(target.value)}
              label="Email Address"
              placeholder='john@example.com'
              type='text'
            />
            <Input
              value={password}
              onChange={({ target }) => setPassword(target.value)}
              label="Password"
              placeholder='Min 8 characters'
              type='password'
            />
          </div>

          {error && <p className='text-red-500 text-xs'>{error}</p>}

          <button type='submit' className='btn-primary'>
            Create account
          </button>

          <p className='text-sm text-gray-400 text-center'>
            Already have an account?{" "}
            <Link className='font-medium text-violet-600 hover:text-violet-700' to="/login">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  )
}

export default SignUp