import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/footer/footer'
import '../components/footer/footer.css'

const Payment = () => {
  const [cart, setCart] = useState([])
  const [deliveryInfo, setDeliveryInfo] = useState(null)
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const savedCart = localStorage.getItem('cart')
    const savedDeliveryInfo = localStorage.getItem('tempDeliveryInfo')
    
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
    if (savedDeliveryInfo) {
      setDeliveryInfo(JSON.parse(savedDeliveryInfo))
    }
  }, [])

  const subtotal = cart.reduce((sum, item) => {
    const price = parseInt(item.price.replace('Rs.', ''))
    return sum + (price * item.quantity)
  }, 0)

  const deliveryFee = 200
  const total = subtotal + deliveryFee

  const handleCardChange = (e) => {
    const { name, value } = e.target
    let formattedValue = value

    // Format card number - spaces every 4 digits
    if (name === 'cardNumber') {
      formattedValue = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim()
      formattedValue = formattedValue.slice(0, 19)
    }

    // Format expiry date - MM/YY
    if (name === 'expiryDate') {
      formattedValue = value.replace(/\D/g, '').slice(0, 4)
      if (formattedValue.length >= 2) {
        formattedValue = formattedValue.slice(0, 2) + '/' + formattedValue.slice(2)
      }
    }

    // CVV - only numbers, max 3
    if (name === 'cvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, 3)
    }

    setCardDetails(prev => ({
      ...prev,
      [name]: formattedValue
    }))
  }

  const validateCardDetails = () => {
    // Card number validation - 16 digits
    const cardNumberDigits = cardDetails.cardNumber.replace(/\s/g, '')
    if (cardNumberDigits.length !== 16) {
      alert('Card number must be 16 digits')
      return false
    }

    // Expiry date validation
    const expiryRegex = /^\d{2}\/\d{2}$/
    if (!expiryRegex.test(cardDetails.expiryDate)) {
      alert('Expiry date must be in MM/YY format')
      return false
    }

    // CVV validation - 3 digits
    if (cardDetails.cvv.length !== 3) {
      alert('CVV must be 3 digits')
      return false
    }

    // Cardholder name validation
    if (!cardDetails.cardholderName.trim()) {
      alert('Cardholder name is required')
      return false
    }

    return true
  }

  const handlePayment = async () => {
    if (!validateCardDetails()) {
      return
    }

    if (!deliveryInfo) {
      alert('Delivery information not found')
      return
    }

    setLoading(true)

    try {
      const orderData = {
        firstName: deliveryInfo.firstName,
        lastName: deliveryInfo.lastName,
        email: deliveryInfo.email,
        phone: deliveryInfo.phone,
        street: deliveryInfo.street,
        city: deliveryInfo.city,
        state: deliveryInfo.state,
        zipCode: deliveryInfo.zipCode,
        country: deliveryInfo.country,
        cart: cart,
        total: total,
        paymentMethod: 'card',
        cardholderName: cardDetails.cardholderName
      }

      const response = await fetch('http://localhost:3001/api/orders/place-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderData)
      })

      const data = await response.json()

      if (data.success) {
        alert(`Order confirmed! SMS confirmation sent to ${deliveryInfo.phone}`)
        // Save delivery info to localStorage
        localStorage.setItem('deliveryInfo', JSON.stringify(deliveryInfo))
        // Clear cart and temp delivery info
        localStorage.removeItem('cart')
        localStorage.removeItem('tempDeliveryInfo')
        navigate('/menu')
      } else {
        alert('Error: ' + (data.message || 'Failed to process payment'))
      }
    } catch (error) {
      console.error('Error processing payment:', error)
      alert('Network error: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div style={{
        minHeight: '100vh',
        backgroundColor: '#FFE8CC',
        padding: '40px 20px'
      }}>
        <div style={{
          maxWidth: '500px',
          margin: '0 auto'
        }}>
          {/* Header */}
          <div style={{
            marginBottom: '30px'
          }}>
            <div style={{
              display: 'flex',
            alignItems: 'center',
            gap: '15px',
            marginBottom: '20px'
          }}>
            <button
              onClick={() => navigate('/checkout')}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '20px',
                cursor: 'pointer',
                color: '#666'
              }}
            >
              ←
            </button>
            <h2 style={{ margin: 0, color: '#333', fontSize: '18px' }}>Payment</h2>
          </div>
        </div>

        {/* Order Summary Card */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          padding: '25px',
          marginBottom: '30px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '20px',
            paddingBottom: '20px',
            borderBottom: '1px solid #eee'
          }}>
            <h3 style={{ margin: 0, color: '#333', fontSize: '16px' }}>Order Summary</h3>
            <span style={{
              backgroundColor: '#FFF3CD',
              color: '#856404',
              padding: '4px 10px',
              borderRadius: '4px',
              fontSize: '12px',
              fontWeight: 'bold'
            }}>TEST MODE</span>
          </div>

          <h1 style={{
            margin: '0 0 25px 0',
            color: '#333',
            fontSize: '32px',
            fontWeight: 'bold'
          }}>Rs {total.toFixed(2)}</h1>

          {/* Cart Items */}
          <div style={{ marginBottom: '20px' }}>
            {cart.map((item, index) => {
              const price = parseInt(item.price.replace('Rs.', ''))
              return (
                <div key={index} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '12px',
                  fontSize: '14px'
                }}>
                  <div>
                    <div style={{ color: '#333', marginBottom: '4px' }}>{item.foodName}</div>
                    <div style={{ color: '#999', fontSize: '12px' }}>Qty {item.quantity}</div>
                  </div>
                  <div style={{ color: '#333', fontWeight: '500' }}>Rs {(price * item.quantity).toFixed(2)}</div>
                </div>
              )
            })}
            {/* Delivery Charge */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: '15px',
              paddingTop: '15px',
              borderTop: '1px solid #eee',
              fontSize: '14px'
            }}>
              <div>
                <div style={{ color: '#333', marginBottom: '4px' }}>Delivery Charge</div>
                <div style={{ color: '#999', fontSize: '12px' }}>Qty 1</div>
              </div>
              <div style={{ color: '#333', fontWeight: '500' }}>Rs {deliveryFee.toFixed(2)}</div>
            </div>
          </div>
        </div>

        {/* Card Payment Form */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          padding: '25px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ margin: '0 0 20px 0', color: '#333', fontSize: '16px' }}>Card Details</h3>

          {/* Card Number */}
          <div style={{ marginBottom: '15px' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#666',
              fontSize: '13px',
              fontWeight: '500'
            }}>Card Number</label>
            <input
              type="text"
              name="cardNumber"
              placeholder="1234 5678 9012 3456"
              value={cardDetails.cardNumber}
              onChange={handleCardChange}
              maxLength="19"
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #ddd',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box',
                fontFamily: 'monospace'
              }}
            />
          </div>

          {/* Cardholder Name */}
          <div style={{ marginBottom: '15px' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#666',
              fontSize: '13px',
              fontWeight: '500'
            }}>Cardholder Name</label>
            <input
              type="text"
              name="cardholderName"
              placeholder="John Doe"
              value={cardDetails.cardholderName}
              onChange={handleCardChange}
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #ddd',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {/* Expiry and CVV */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
            <div>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                color: '#666',
                fontSize: '13px',
                fontWeight: '500'
              }}>Expiry Date</label>
              <input
                type="text"
                name="expiryDate"
                placeholder="MM/YY"
                value={cardDetails.expiryDate}
                onChange={handleCardChange}
                maxLength="5"
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  fontSize: '14px',
                  boxSizing: 'border-box',
                  fontFamily: 'monospace'
                }}
              />
            </div>
            <div>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                color: '#666',
                fontSize: '13px',
                fontWeight: '500'
              }}>CVV</label>
              <input
                type="text"
                name="cvv"
                placeholder="123"
                value={cardDetails.cvv}
                onChange={handleCardChange}
                maxLength="3"
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  fontSize: '14px',
                  boxSizing: 'border-box',
                  fontFamily: 'monospace'
                }}
              />
            </div>
          </div>

          {/* Pay Button */}
          <button
            onClick={handlePayment}
            disabled={loading}
            style={{
              width: '100%',
              padding: '14px',
              backgroundColor: loading ? '#ccc' : '#e67e22',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'background-color 0.3s'
            }}
            onMouseEnter={(e) => !loading && (e.target.style.backgroundColor = '#d46315')}
            onMouseLeave={(e) => !loading && (e.target.style.backgroundColor = '#e67e22')}
          >
            {loading ? 'Processing...' : `Pay Rs ${total.toFixed(2)}`}
          </button>

          {/* Footer */}
          <div style={{
            marginTop: '20px',
            textAlign: 'center',
            color: '#999',
            fontSize: '12px'
          }}>
            <span>Powered by </span>
            <span style={{ color: '#635BFF', fontWeight: 'bold' }}>Stripe</span>
          </div>
        </div>
      </div>
    </div>
    <Footer />
    </>
  )
}

export default Payment
