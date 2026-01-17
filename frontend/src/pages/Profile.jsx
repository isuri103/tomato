import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import Footer from '../components/footer/footer'
import '../components/footer/footer.css'

const Profile = () => {
  const userStr = localStorage.getItem('user')
  const user = userStr ? JSON.parse(userStr) : null
  const navigate = useNavigate()

  if (!user) {
    navigate('/login')
    return null
  }

  // Get first letter of name for avatar fallback
  const getInitials = (name) => {
    if (!name) return 'U'
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }

  return (
    <div style={{
      minHeight: '100vh',
      backgroundImage: `url(${assets.soup})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center top',
      backgroundAttachment: 'fixed',
      padding: '40px 20px'
    }}>
      <div style={{
        maxWidth: '600px',
        margin: '0 auto',
        backgroundColor: 'white',
        borderRadius: '20px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        overflow: 'hidden'
      }}>
        {/* Header Section with Gradient */}
        <div style={{
          background: 'linear-gradient(135deg, #ff6b6b 0%, #ffa500 100%)',
          padding: '50px 30px',
          textAlign: 'center',
          color: 'white',
          position: 'relative'
        }}>
          {/* Profile Image/Avatar */}
          <div style={{
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            margin: '0 auto 20px',
            border: '5px solid white',
            boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
            overflow: 'hidden',
            backgroundColor: 'rgba(255,255,255,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <img 
              src={assets.profile} 
              alt="Profile" 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover' 
              }} 
              onError={(e) => {
                e.target.style.display = 'none'
                e.target.parentElement.textContent = getInitials(user.name)
                e.target.parentElement.style.fontSize = '48px'
                e.target.parentElement.style.fontWeight = 'bold'
              }}
            />
          </div>
          
          {/* User Name */}
          <h1 style={{ 
            margin: '0',
            fontSize: '32px',
            fontWeight: 'bold',
            textShadow: '0 2px 4px rgba(0,0,0,0.2)'
          }}>
            {user.name || 'User'}
          </h1>
          <p style={{ 
            margin: '10px 0 0',
            fontSize: '16px',
            opacity: 0.9
          }}>
            Welcome to your profile
          </p>
        </div>

        {/* Profile Details Section */}
        <div style={{ padding: '40px 30px' }}>
          <div style={{
            marginBottom: '30px'
          }}>
            <h2 style={{
              fontSize: '24px',
              color: '#333',
              marginBottom: '30px',
              borderBottom: '2px solid #f0f0f0',
              paddingBottom: '15px'
            }}>
              Account Information
            </h2>

            {/* Name Field */}
            <div style={{
              marginBottom: '25px',
              padding: '20px',
              backgroundColor: '#f9f9f9',
              borderRadius: '12px',
              borderLeft: '4px solid #ffa500'
            }}>
              <div style={{
                fontSize: '12px',
                color: '#666',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                marginBottom: '8px',
                fontWeight: '600'
              }}>
                Full Name
              </div>
              <div style={{
                fontSize: '18px',
                color: '#333',
                fontWeight: '500'
              }}>
                {user.name || 'Not provided'}
              </div>
            </div>

            {/* Email Field */}
            <div style={{
              marginBottom: '25px',
              padding: '20px',
              backgroundColor: '#f9f9f9',
              borderRadius: '12px',
              borderLeft: '4px solid #ff6b6b'
            }}>
              <div style={{
                fontSize: '12px',
                color: '#666',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                marginBottom: '8px',
                fontWeight: '600'
              }}>
                Email Address
              </div>
              <div style={{
                fontSize: '18px',
                color: '#333',
                fontWeight: '500'
              }}>
                {user.email || 'Not provided'}
              </div>
            </div>

            {/* User ID Field (if available) */}
            {user.id && (
              <div style={{
                marginBottom: '25px',
                padding: '20px',
                backgroundColor: '#f9f9f9',
                borderRadius: '12px',
                borderLeft: '4px solid #4ecdc4'
              }}>
                <div style={{
                  fontSize: '12px',
                  color: '#666',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  marginBottom: '8px',
                  fontWeight: '600'
                }}>
                  User ID
                </div>
                <div style={{
                  fontSize: '14px',
                  color: '#666',
                  fontFamily: 'monospace'
                }}>
                  {user.id}
                </div>
              </div>
            )}
          </div>

          {/* Logout Button */}
          <button
            onClick={() => {
              localStorage.removeItem('user')
              navigate('/')
            }}
            style={{
              width: '100%',
              backgroundColor: '#ff6b6b',
              color: 'white',
              border: 'none',
              padding: '15px 30px',
              borderRadius: '12px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(255, 107, 107, 0.3)'
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = '#ff5252'
              e.target.style.transform = 'translateY(-2px)'
              e.target.style.boxShadow = '0 6px 20px rgba(255, 107, 107, 0.4)'
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = '#ff6b6b'
              e.target.style.transform = 'translateY(0)'
              e.target.style.boxShadow = '0 4px 15px rgba(255, 107, 107, 0.3)'
            }}
          >
            Logout
          </button>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Profile