import React, { useState, useEffect } from 'react'
import './navbar.css'
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom'
import { assets } from '../../assets/assets'

const Navbar = () => {
  const userStr = localStorage.getItem('user')
  const user = userStr ? JSON.parse(userStr) : null
  const location = useLocation()
  const navigate = useNavigate()
  const [searchActive, setSearchActive] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [searchQuantities, setSearchQuantities] = useState({})
  const isMenuPage = location.pathname === '/menu'

  // Add blur effect to menu page when search is active
  useEffect(() => {
    const menuPage = document.getElementById('menu-page')
    if (menuPage) {
      if (searchActive && searchQuery.trim() !== '') {
        menuPage.classList.add('search-blur')
      } else {
        menuPage.classList.remove('search-blur')
      }
    }
  }, [searchActive, searchQuery])

  // Food and menu data
  const allItems = [
    { id: 'food_1', name: 'Beans platter', price: 'Rs.1550', type: 'food' },
    { id: 'food_2', name: 'Butter Chicken', price: 'Rs.2300', type: 'food' },
    { id: 'food_3', name: 'Paneer Tikka', price: 'Rs.1500', type: 'food' },
    { id: 'food_4', name: 'Jumbo baked sausagous', price: 'Rs.2400', type: 'food' },
    { id: 'food_5', name: 'Samosa', price: 'Rs.500', type: 'food' },
    { id: 'food_6', name: 'Naan Bread', price: 'Rs.650', type: 'food' },
    { id: 'food_7', name: 'Chicken rapper', price: 'Rs.500', type: 'food' },
    { id: 'food_8', name: 'Kebab', price: 'Rs.300', type: 'food' },
    { id: 'food_9', name: 'Cheese Soup', price: 'Rs.700', type: 'food' },
    { id: 'food_10', name: 'Chow Mein', price: 'Rs.800', type: 'food' },
    { id: 'food_11', name: 'Strawberry jug', price: 'Rs.550', type: 'food' },
    { id: 'food_12', name: 'Ice cream scoops', price: 'Rs.550', type: 'food' },
    { id: 'food_13', name: 'Vegi Sandwitch', price: 'Rs.400', type: 'food' },
    { id: 'food_14', name: 'Ham Sandwitch', price: 'Rs.600', type: 'food' },
    { id: 'food_15', name: 'Egg Sandwitch', price: 'Rs.400', type: 'food' },
    { id: 'food_16', name: 'Submarine', price: 'Rs.360', type: 'food' },
    { id: 'food_17', name: 'Cupcake', price: 'Rs.340', type: 'food' },
    { id: 'food_18', name: 'Strawberry cheesecake', price: 'Rs.330', type: 'food' },
    { id: 'food_19', name: 'Saag Gosht', price: 'Rs.350', type: 'food' },
    { id: 'food_20', name: 'Dopiaza', price: 'Rs.310', type: 'food' },
    { id: 'food_21', name: 'Biryani Special', price: 'Rs.550', type: 'food' },
    { id: 'food_22', name: 'Achari Murgh', price: 'Rs.370', type: 'food' },
    { id: 'food_23', name: 'Laal Maas', price: 'Rs.390', type: 'food' },
    { id: 'food_24', name: 'Dhansak', price: 'Rs.320', type: 'food' },
    { id: 'food_25', name: 'Peshwari Naan', price: 'Rs.120', type: 'food' },
    { id: 'food_26', name: 'Tandoori Naan', price: 'Rs.110', type: 'food' },
    { id: 'food_27', name: 'Garlic Naan', price: 'Rs.105', type: 'food' },
    { id: 'food_28', name: 'Roti', price: 'Rs.30', type: 'food' },
    { id: 'food_29', name: 'Paratha', price: 'Rs.80', type: 'food' },
    { id: 'food_30', name: 'Raita', price: 'Rs.60', type: 'food' },
    { id: 'food_31', name: 'Lassi', price: 'Rs.90', type: 'food' },
    { id: 'food_32', name: 'Kheer', price: 'Rs.150', type: 'food' },
    { id: 'menu_1', name: 'Grilled Chicken', price: 'Rs.350', type: 'menu' },
    { id: 'menu_2', name: 'Tandoori Prawns', price: 'Rs.400', type: 'menu' },
    { id: 'menu_3', name: 'Malai Kofta', price: 'Rs.320', type: 'menu' },
    { id: 'menu_4', name: 'Paneer Makhani', price: 'Rs.450', type: 'menu' },
    { id: 'menu_5', name: 'Chicken Tikka Masala', price: 'Rs.380', type: 'menu' },
    { id: 'menu_6', name: 'Lamb Rogan Josh', price: 'Rs.420', type: 'menu' },
    { id: 'menu_7', name: 'Palak Paneer', price: 'Rs.390', type: 'menu' },
    { id: 'menu_8', name: 'Shahi Tukda', price: 'Rs.360', type: 'menu' }
  ]

  const handleSearchClick = () => {
    setSearchActive(true)
  }

  const handleSearch = (e) => {
    const query = e.target.value
    setSearchQuery(query)

    if (query.trim() === '') {
      setSearchResults([])
      return
    }

    const results = allItems.filter(item =>
      item.name.toLowerCase().includes(query.toLowerCase())
    )
    setSearchResults(results)
  }

  const handleClearSearch = () => {
    setSearchActive(false)
    setSearchQuery('')
    setSearchResults([])
    setSearchQuantities({})
  }

  const handleIncrement = (itemId) => {
    setSearchQuantities(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }))
  }

  const handleDecrement = (itemId) => {
    setSearchQuantities(prev => ({
      ...prev,
      [itemId]: prev[itemId] > 0 ? prev[itemId] - 1 : 0
    }))
  }

  const handleAddToCart = (item) => {
    const quantity = searchQuantities[item.id] || 0
    if (quantity === 0) {
      alert('Please select a quantity')
      return
    }

    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]')
    const existingItem = existingCart.find(cartItem => cartItem.foodId === item.id)

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      existingCart.push({
        foodId: item.id,
        foodName: item.name,
        price: item.price,
        quantity: quantity
      })
    }

    localStorage.setItem('cart', JSON.stringify(existingCart))
    setSearchQuantities(prev => ({
      ...prev,
      [item.id]: 0
    }))
    alert(`${item.name} added to cart!`)
  }

  const handleProfileClick = () => {
    navigate('/profile')
  }

  const handleCartClick = () => {
    navigate('/cart')
  }

  // Show profile icon on all pages except Home page
  const showProfileIcon = location.pathname !== '/'

  return (
    <>
      <div className='navbar'>
        <img src={assets.logo} alt="Logo" />
        <ul className='navbar-menu'>
          <li><NavLink to="/" className={({isActive}) => isActive ? 'active' : ''}>Home</NavLink></li>
          <li><NavLink to="/menu" className={({isActive}) => isActive ? 'active' : ''}>Menu</NavLink></li>
          <li><NavLink to="/mobile-app" className={({isActive}) => isActive ? 'active' : ''}>Mobile-app</NavLink></li>
          <li><NavLink to="/contact-us" className={({isActive}) => isActive ? 'active' : ''}>Contact us</NavLink></li>
        </ul>
        <div className='navbar-icons'>
          <img 
            src={assets.search_icon} 
            alt="Search" 
            onClick={handleSearchClick}
            style={{ cursor: 'pointer' }}
          />
          <img src={assets.basket_icon} alt="Basket" onClick={handleCartClick} style={{ cursor: 'pointer' }} />
          {showProfileIcon ? (
            <img src={assets.profile} alt="Profile" onClick={handleProfileClick} style={{ cursor: 'pointer', height: '30px' }} />
          ) : (
            <Link to="/signin"><button className='signin-btn'>Sign In</button></Link>
          )}
        </div>
      </div>

      {/* Search Box at Top Center - Only on Menu Page */}
      {isMenuPage && searchActive && (
        <>
          <div 
            className='search-blur-overlay'
            onClick={handleClearSearch}
          />
          <div className='search-top-box'>
            <button 
              className='search-close-top-btn'
              onClick={handleClearSearch}
            >✕</button>
            <input
              type="text"
              placeholder="Search food or menu items..."
              value={searchQuery}
              onChange={handleSearch}
              className='search-top-input'
              autoFocus
            />
          </div>

          {/* Search Results - Below search box */}
          {searchQuery.trim() !== '' && (
            <div className='search-results-container'>
              {searchResults.length === 0 ? (
                <p style={{ color: '#999', textAlign: 'center', padding: '20px' }}>
                  No items found matching "{searchQuery}"
                </p>
              ) : (
                <div className='results-grid-full'>
                  {searchResults.map(item => (
                    <div key={item.id} className='search-result-card-full'>
                      <img src={assets[item.id]} alt={item.name} />
                      <h4>{item.name}</h4>
                      <p>{item.price}</p>
                      <div className='button-container-search'>
                        <button 
                          className='qty-btn-search'
                          onClick={() => handleDecrement(item.id)}
                        >−</button>
                        <span className='qty-display-search'>{searchQuantities[item.id] || 0}</span>
                        <button 
                          className='qty-btn-search'
                          onClick={() => handleIncrement(item.id)}
                        >+</button>
                      </div>
                      <button 
                        className='add-cart-btn-search'
                        onClick={() => handleAddToCart(item)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      )}
    </>
  )
}

export default Navbar
