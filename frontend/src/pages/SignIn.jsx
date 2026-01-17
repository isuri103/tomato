import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import Footer from '../components/footer/footer'
import '../components/footer/footer.css'

const SignIn = () => {
  const [formData, setFormData] = useState({
    name: '',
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
      const response = await fetch('http://localhost:3005/api/users/register', {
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
        alert('Account created successfully!')
        // Save user data to localStorage
        localStorage.setItem('user', JSON.stringify({
          name: formData.name,
          email: formData.email,
          id: data.user._id || data.user.id
        }))
        // Clear form and redirect to profile page
        setFormData({ name: '', email: '', password: '' })
        navigate('/profile')
      } else {
        alert(data.message || 'Error creating account')
      }
    } catch (error) {
      console.error('Registration error:', error)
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
          padding: '35px',
          borderRadius: '10px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
          width: '300px',
          textAlign: 'center'
        }}>
          <h2>Create Account</h2>
          <p></p>
          <div style={{ marginBottom: '15px' }}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }}
              required
            />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <input
              type="email"
              name="email"
              placeholder="Your Email"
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
            cursor: 'pointer',
            marginBottom: '15px'
          }}>Create Account</button>
          <p>Already have an account? <Link to="/login" style={{ color: '#ff7e8b', textDecoration: 'none' }}>Login here</Link></p>
        </form>
      </div>
      <Footer />
    </>
  )
}

export default SignIn