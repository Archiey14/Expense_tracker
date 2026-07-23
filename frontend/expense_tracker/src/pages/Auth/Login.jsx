import React from 'react'
import AuthLayout from '../../components/layouts/AuthLayout'
import Input from '../../components/inputs/Input'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { validateEmail,validatePassword } from '../../utils/helper'
 

const Login = () => {
  const[email,setEmail] = useState("")
  const[password,setPassword] = useState("")
  const[error,setError] = useState(null)

  const navigate = useNavigate()

  //Handle login form submit

  const handleLogin = async (e) => {
  e.preventDefault();

  if (!validateEmail(email)) {
    setError("Please enter a valid email address.")
    return;
  }

  if (!validatePassword(password)) {
    setError("Please enter a valid password")
    return;
  }

  setError("")

  try {
    const response = await fetch("http://localhost:8000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    })

    const data = await response.json()

    if (!response.ok) {
      setError(data.message || "Something went wrong")
      return
    }

    // Save token for authenticated requests later
    localStorage.setItem("token", data.token)
    navigate("/dashboard")
  } catch (err) {
    setError("Unable to connect to server")
  }
}


  return (
    <AuthLayout>
      <div className="w-full max-w-sm">
        <h3 className='text-2xl font-bold text-gray-900'>Welcome back</h3>
        <p className='text-sm text-gray-400 mt-1.5 mb-8'>
          Sign in to your account
        </p>

        <form onSubmit={handleLogin} className='space-y-5'>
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

          {error && <p className='text-red-500 text-xs'>{error}</p>}

          <button type='submit' className='btn-primary'>
            Sign in
          </button>

          <p className='text-sm text-gray-400 text-center'>
            Don't have an account?{" "}
            <Link className="font-medium text-violet-600 hover:text-violet-700" to="/signup">
              Create one
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  )
}

export default Login