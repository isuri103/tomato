import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import Footer from '../components/footer/footer'
import '../components/footer/footer.css'

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch('http://localhost:3005/api/users/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      let data
      try {
        data = await response.json()
      } catch (jsonError) {
        console.error('Failed to parse response:', jsonError)
        alert('Server error: Invalid response. Please try again.')
        return
      }

      if (response.ok) {
        alert('Login successful! Welcome back!')
        // Save user data to localStorage
        if (data.user) {
          localStorage.setItem('user', JSON.stringify(data.user))
          setFormData({ email: '', password: '' })
          navigate('/profile')
        } else {
          alert('Login successful but user data not received')
        }
      } else {
        alert(data.message || 'Login failed. Please check your credentials.')
      }
    } catch (error) {
      console.error('Login error:', error)
      alert(`Network error: ${error.message}. Please make sure the server is running.`)
    }
  }

  return (
    <>
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundImage: `url(${assets.cake})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}>
        <form onSubmit={handleSubmit} style={{
          backgroundColor: 'white',
          padding: '40px',
          borderRadius: '10px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
          width: '300px',
          textAlign: 'center'
        }}>
          <h2>Login</h2>
          <div style={{ marginBottom: '15px' }}>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }}
              required
            />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }}
              required
            />
          </div>
          <button type="submit" style={{
            backgroundColor: 'orange',
            color: 'white',
            border: 'none',
            padding: '10px',
            borderRadius: '5px',
            width: '100%',
            cursor: 'pointer'
          }}>Login</button>
          <p style={{ marginTop: '15px' }}>Don't have an account? <Link to="/signin" style={{ color: '#ff7e8b', textDecoration: 'none' }}>Sign up here</Link></p>
        </form>
      </div>
      <Footer />
    </>
  )
}

export default Login