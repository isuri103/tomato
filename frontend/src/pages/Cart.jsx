import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import Footer from '../components/footer/footer'
import '../components/footer/footer.css'

const Cart = () => {
  const [cart, setCart] = useState([])
  const [promoCode, setPromoCode] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }, [])

  const removeFromCart = (foodId) => {
    const updatedCart = cart.filter(item => item.foodId !== foodId)
    setCart(updatedCart)
    localStorage.setItem('cart', JSON.stringify(updatedCart))
  }

  const updateQuantity = (foodId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(foodId)
    } else {
      const updatedCart = cart.map(item =>
        item.foodId === foodId ? { ...item, quantity: newQuantity } : item
      )
      setCart(updatedCart)
      localStorage.setItem('cart', JSON.stringify(updatedCart))
    }
  }

  const subtotal = cart.reduce((sum, item) => {
    const price = parseInt(item.price.replace('Rs.', ''))
    return sum + (price * item.quantity)
  }, 0)

  const deliveryFee = 200
  const total = subtotal + deliveryFee

  const handlePromoCode = () => {
    alert('Promo code: ' + promoCode + ' applied!')
    setPromoCode('')
  }

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty!')
      return
    }
    navigate('/checkout')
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
          <h1 style={{ marginBottom: '30px', color: '#333' }}>Shopping Cart</h1>

      {cart.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '60px 20px',
          backgroundColor: 'white',
          borderRadius: '10px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: '#666' }}>Your cart is empty</h2>
          <p style={{ color: '#999', marginBottom: '20px' }}>Add some delicious food items to get started!</p>
          <button
            onClick={() => navigate('/menu')}
            style={{
              backgroundColor: '#ff7e5f',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '30px' }}>
          {/* Cart Items Table */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '10px',
            padding: '20px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            overflowX: 'auto'
          }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #f0f0f0' }}>
                  <th style={{ padding: '15px', textAlign: 'left', color: '#666', fontWeight: '600' }}>Items</th>
                  <th style={{ padding: '15px', textAlign: 'left', color: '#666', fontWeight: '600' }}>Title</th>
                  <th style={{ padding: '15px', textAlign: 'left', color: '#666', fontWeight: '600' }}>Price</th>
                  <th style={{ padding: '15px', textAlign: 'center', color: '#666', fontWeight: '600' }}>Quantity</th>
                  <th style={{ padding: '15px', textAlign: 'left', color: '#666', fontWeight: '600' }}>Total</th>
                  <th style={{ padding: '15px', textAlign: 'center', color: '#666', fontWeight: '600' }}>Remove</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item) => {
                  const price = parseInt(item.price.replace('Rs.', ''))
                  const itemTotal = price * item.quantity
                  return (
                    <tr key={item.foodId} style={{ borderBottom: '1px solid #f0f0f0' }}>
                      <td style={{ padding: '15px' }}>
                        <img
                          src={assets[item.foodId]}
                          alt={item.foodName}
                          style={{ width: '60px', height: '60px', borderRadius: '5px', objectFit: 'cover' }}
                        />
                      </td>
                      <td style={{ padding: '15px', color: '#333', fontWeight: '500' }}>{item.foodName}</td>
                      <td style={{ padding: '15px', color: '#666' }}>{item.price}</td>
                      <td style={{ padding: '15px' }}>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px'
                        }}>
                          <button
                            onClick={() => updateQuantity(item.foodId, item.quantity - 1)}
                            style={{
                              width: '30px',
                              height: '30px',
                              border: '1px solid #ddd',
                              borderRadius: '3px',
                              cursor: 'pointer',
                              backgroundColor: '#f5f5f5'
                            }}
                          >
                            −
                          </button>
                          <span style={{ minWidth: '30px', textAlign: 'center', fontWeight: '500' }}>
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.foodId, item.quantity + 1)}
                            style={{
                              width: '30px',
                              height: '30px',
                              border: '1px solid #ddd',
                              borderRadius: '3px',
                              cursor: 'pointer',
                              backgroundColor: '#f5f5f5'
                            }}
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td style={{ padding: '15px', color: '#333', fontWeight: '600' }}>Rs.{itemTotal}</td>
                      <td style={{ padding: '15px', textAlign: 'center' }}>
                        <button
                          onClick={() => removeFromCart(item.foodId)}
                          style={{
                            backgroundColor: '#ff6b6b',
                            color: 'white',
                            border: 'none',
                            padding: '5px 10px',
                            borderRadius: '3px',
                            cursor: 'pointer',
                            fontSize: '14px'
                          }}
                        >
                          x
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Cart Sidebar */}
          <div>
            {/* Promo Code Section */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '10px',
              padding: '20px',
              marginBottom: '20px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}>
              <p style={{ color: '#666', marginBottom: '15px', fontSize: '14px' }}>If you have a promo code, Enter it here</p>
              <div style={{ display: 'flex', gap: '10px' }}>
                <input
                  type="text"
                  placeholder="promo code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  style={{
                    flex: 1,
                    padding: '10px',
                    border: '1px solid #ddd',
                    borderRadius: '5px',
                    fontSize: '14px'
                  }}
                />
                <button
                  onClick={handlePromoCode}
                  style={{
                    backgroundColor: '#333',
                    color: 'white',
                    border: 'none',
                    padding: '10px 20px',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  Submit
                </button>
              </div>
            </div>

            {/* Cart Totals Section */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '10px',
              padding: '20px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}>
              <h2 style={{ margin: '0 0 20px 0', color: '#333', fontSize: '20px' }}>Cart Totals</h2>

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
                onClick={handleCheckout}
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
                  textTransform: 'uppercase'
                }}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
    <Footer />
    </>
  )
}

export default Cart
