import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/footer/footer'
import '../components/footer/footer.css'

const Checkout = () => {
  const [cart, setCart] = useState([])
  const [deliveryInfo, setDeliveryInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    phone: ''
  })
  const navigate = useNavigate()

  useEffect(() => {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setDeliveryInfo(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const subtotal = cart.reduce((sum, item) => {
    const price = parseInt(item.price.replace('Rs.', ''))
    return sum + (price * item.quantity)
  }, 0)

  const deliveryFee = 200
  const total = subtotal + deliveryFee

  const handlePayment = () => {
    // Validate all fields are filled
    if (!deliveryInfo.firstName || !deliveryInfo.lastName || !deliveryInfo.email ||
        !deliveryInfo.street || !deliveryInfo.city || !deliveryInfo.state ||
        !deliveryInfo.zipCode || !deliveryInfo.country || !deliveryInfo.phone) {
      alert('Please fill in all delivery information fields')
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(deliveryInfo.email)) {
      alert('Please enter a valid email address')
      return
    }

    // Phone number validation - exactly 10 digits
    const phoneRegex = /^\d{10}$/
    if (!phoneRegex.test(deliveryInfo.phone.replace(/\D/g, ''))) {
      alert('Phone number should contain exactly 10 digits')
      return
    }

    // Save delivery info to temporary storage and navigate to payment
    localStorage.setItem('tempDeliveryInfo', JSON.stringify(deliveryInfo))
    navigate('/payment')
  }

  return (
    <>
      <div style={{
        minHeight: '100vh',
        backgroundColor: '#FFF5E6',
        width: '100%'
      }}>
        <div style={{
          padding: '40px 20px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <h1 style={{ marginBottom: '40px', color: '#333' }}>Checkout</h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '40px' }}>
        {/* Delivery Information Section */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '10px',
          padding: '30px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ margin: '0 0 30px 0', color: '#333', fontSize: '20px' }}>Delivery Information</h2>

          {/* First Name and Last Name */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
            <input
              type="text"
              name="firstName"
              placeholder="First name"
              value={deliveryInfo.firstName}
              onChange={handleChange}
              style={{
                padding: '12px',
                border: '1px solid #ddd',
                borderRadius: '5px',
                fontSize: '14px',
                fontFamily: 'Arial, sans-serif'
              }}
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last name"
              value={deliveryInfo.lastName}
              onChange={handleChange}
              style={{
                padding: '12px',
                border: '1px solid #ddd',
                borderRadius: '5px',
                fontSize: '14px',
                fontFamily: 'Arial, sans-serif'
              }}
            />
          </div>

          {/* Email Address */}
          <div style={{ marginBottom: '15px' }}>
            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={deliveryInfo.email}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #ddd',
                borderRadius: '5px',
                fontSize: '14px',
                fontFamily: 'Arial, sans-serif',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {/* Street */}
          <div style={{ marginBottom: '15px' }}>
            <input
              type="text"
              name="street"
              placeholder="Street"
              value={deliveryInfo.street}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #ddd',
                borderRadius: '5px',
                fontSize: '14px',
                fontFamily: 'Arial, sans-serif',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {/* City and State */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
            <input
              type="text"
              name="city"
              placeholder="City"
              value={deliveryInfo.city}
              onChange={handleChange}
              style={{
                padding: '12px',
                border: '1px solid #ddd',
                borderRadius: '5px',
                fontSize: '14px',
                fontFamily: 'Arial, sans-serif'
              }}
            />
            <input
              type="text"
              name="state"
              placeholder="State"
              value={deliveryInfo.state}
              onChange={handleChange}
              style={{
                padding: '12px',
                border: '1px solid #ddd',
                borderRadius: '5px',
                fontSize: '14px',
                fontFamily: 'Arial, sans-serif'
              }}
            />
          </div>

          {/* Zip Code and Country */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
            <input
              type="text"
              name="zipCode"
              placeholder="Zip code"
              value={deliveryInfo.zipCode}
              onChange={handleChange}
              style={{
                padding: '12px',
                border: '1px solid #ddd',
                borderRadius: '5px',
                fontSize: '14px',
                fontFamily: 'Arial, sans-serif'
              }}
            />
            <input
              type="text"
              name="country"
              placeholder="Country"
              value={deliveryInfo.country}
              onChange={handleChange}
              style={{
                padding: '12px',
                border: '1px solid #ddd',
                borderRadius: '5px',
                fontSize: '14px',
                fontFamily: 'Arial, sans-serif'
              }}
            />
          </div>

          {/* Phone */}
          <div style={{ marginBottom: '15px' }}>
            <input
              type="tel"
              name="phone"
              placeholder="Phone"
              value={deliveryInfo.phone}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #ddd',
                borderRadius: '5px',
                fontSize: '14px',
                fontFamily: 'Arial, sans-serif',
                boxSizing: 'border-box'
              }}
            />
          </div>
        </div>

        {/* Cart Totals Section */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '10px',
          padding: '30px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          height: 'fit-content'
        }}>
          <h2 style={{ margin: '0 0 25px 0', color: '#333', fontSize: '20px' }}>Cart Totals</h2>

          <div style={{ marginBottom: '15px', display: 'flex', justifyContent: 'space-between', paddingBottom: '15px', borderBottom: '1px solid #f0f0f0' }}>
            <span style={{ color: '#666' }}>Subtotal</span>
            <span style={{ color: '#333', fontWeight: '500' }}>Rs.{subtotal}</span>
          </div>

          <div style={{ marginBottom: '15px', display: 'flex', justifyContent: 'space-between', paddingBottom: '15px', borderBottom: '1px solid #f0f0f0' }}>
            <span style={{ color: '#666' }}>Delivery Fee</span>
            <span style={{ color: '#333', fontWeight: '500' }}>Rs.{deliveryFee}</span>
          </div>

          <div style={{ marginBottom: '25px', display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: '#333', fontWeight: '700', fontSize: '16px' }}>Total</span>
            <span style={{ color: '#333', fontWeight: '700', fontSize: '16px' }}>Rs.{total}</span>
          </div>

          <button
            onClick={handlePayment}
            style={{
              width: '100%',
              backgroundColor: '#ff7e5f',
              color: 'white',
              border: 'none',
              padding: '15px',
              borderRadius: '5px',
              cursor: 'pointer',
              fontWeight: '700',
              fontSize: '16px',
              textTransform: 'uppercase',
              transition: 'background-color 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#ff6347'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#ff7e5f'}
          >
            Proceed to Payment
          </button>
        </div>
        </div>
      </div>
    </div>
    <Footer />
    </>
  )
}

export default Checkout
