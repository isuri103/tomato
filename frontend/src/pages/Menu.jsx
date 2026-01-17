import { useState, useEffect } from 'react'
import { assets } from '../assets/assets'
import Footer from '../components/footer/footer'
import '../components/footer/footer.css'

const Menu = () => {
  const [quantities, setQuantities] = useState({
    food_1: 0, food_2: 0, food_3: 0, food_4: 0, food_5: 0, food_6: 0, food_7: 0, food_8: 0,
    food_9: 0, food_10: 0, food_11: 0, food_12: 0, food_13: 0, food_14: 0, food_15: 0, food_16: 0,
    food_17: 0, food_18: 0, food_19: 0, food_20: 0, food_21: 0, food_22: 0, food_23: 0, food_24: 0,
    food_25: 0, food_26: 0, food_27: 0, food_28: 0, food_29: 0, food_30: 0, food_31: 0, food_32: 0,
    menu_1: 0, menu_2: 0, menu_3: 0, menu_4: 0, menu_5: 0, menu_6: 0, menu_7: 0, menu_8: 0
  })

  const foodPrices = {
    food_1: 'Rs.1550', food_2: 'Rs.2300', food_3: 'Rs.1500', food_4: 'Rs.2400',
    food_5: 'Rs.500', food_6: 'Rs.650', food_7: 'Rs.500', food_8: 'Rs.300',
    food_9: 'Rs.700', food_10: 'Rs.800', food_11: 'Rs.550', food_12: 'Rs.550',
    food_13: 'Rs.400', food_14: 'Rs.600', food_15: 'Rs.400', food_16: 'Rs.360',
    food_17: 'Rs.340', food_18: 'Rs.330', food_19: 'Rs.350', food_20: 'Rs.310',
    food_21: 'Rs.550', food_22: 'Rs.370', food_23: 'Rs.390', food_24: 'Rs.320',
    food_25: 'Rs.120', food_26: 'Rs.110', food_27: 'Rs.105', food_28: 'Rs.30',
    food_29: 'Rs.80', food_30: 'Rs.60', food_31: 'Rs.90', food_32: 'Rs.150',
    menu_1: 'Rs.350', menu_2: 'Rs.400', menu_3: 'Rs.320', menu_4: 'Rs.450',
    menu_5: 'Rs.380', menu_6: 'Rs.420', menu_7: 'Rs.390', menu_8: 'Rs.360'
  }

  const foodNames = {
    food_1: 'Beans platter', food_2: 'Butter Chicken', food_3: 'Paneer Tikka', food_4: 'Jumbo baked sausagous',
    food_5: 'Samosa', food_6: 'Naan Bread', food_7: 'Chicken rapper', food_8: 'Kebab',
    food_9: 'Cheese Soup', food_10: 'Chow Mein', food_11: 'Strawberry jug', food_12: 'Ice cream scoops',
    food_13: 'Vegi Sandwitch', food_14: 'Ham Sandwitch', food_15: 'Egg Sandwitch', food_16: 'Submarine',
    food_17: 'Cupcake', food_18: 'Strawberry cheesecake', food_19: 'Saag Gosht', food_20: 'Dopiaza',
    food_21: 'Biryani Special', food_22: 'Achari Murgh', food_23: 'Laal Maas', food_24: 'Dhansak',
    food_25: 'Peshwari Naan', food_26: 'Tandoori Naan', food_27: 'Garlic Naan', food_28: 'Roti',
    food_29: 'Paratha', food_30: 'Raita', food_31: 'Lassi', food_32: 'Kheer',
    menu_1: 'Grilled Chicken', menu_2: 'Tandoori Prawns', menu_3: 'Malai Kofta', menu_4: 'Paneer Makhani',
    menu_5: 'Chicken Tikka Masala', menu_6: 'Lamb Rogan Josh', menu_7: 'Palak Paneer', menu_8: 'Shahi Tukda'
  }

  const handleIncrement = (foodId) => {
    setQuantities(prev => ({
      ...prev,
      [foodId]: prev[foodId] + 1
    }))
    addToCart(foodId)
  }

  const addToCart = (foodId) => {
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]')
    const existingItem = existingCart.find(item => item.foodId === foodId)

    if (existingItem) {
      existingItem.quantity += 1
    } else {
      existingCart.push({
        foodId: foodId,
        foodName: foodNames[foodId],
        price: foodPrices[foodId],
        quantity: 1
      })
    }

    localStorage.setItem('cart', JSON.stringify(existingCart))
  }

  const handleDecrement = (foodId) => {
    setQuantities(prev => ({
      ...prev,
      [foodId]: prev[foodId] > 0 ? prev[foodId] - 1 : 0
    }))
  }

  const cardStyle = {
    flex: '1',
    minWidth: '280px',
    backgroundColor: 'white',
    borderRadius: '15px',
    overflow: 'hidden',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s ease',
    display: 'flex',
    flexDirection: 'column'
  }

  const imgStyle = {
    width: '100%',
    height: '250px',
    objectFit: 'cover'
  }

  const contentStyle = { padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }
  const titleStyle = { margin: '0 0 10px 0', fontSize: '18px' }
  const descStyle = { color: '#666', margin: '0 0 15px 0', fontSize: '14px', flex: 1 }
  
  const buttonContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    justifyContent: 'flex-end',
    marginTop: 'auto'
  }

  const btnStyle = {
    width: '35px',
    height: '35px',
    border: 'none',
    borderRadius: '50%',
    backgroundColor: '#e67e22',
    color: 'white',
    fontSize: '20px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background-color 0.3s ease'
  }

  const quantityStyle = {
    fontSize: '18px',
    fontWeight: 'bold',
    minWidth: '30px',
    textAlign: 'center'
  }

  const FoodCardWindow = ({ foodId, foodName, price }) => (
    <div style={cardStyle} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
      <img src={assets[foodId]} alt={foodName} style={imgStyle} />
      <div style={contentStyle}>
        <h3 style={titleStyle}>{foodName}</h3>
        <p style={descStyle}>{price}</p>
        <div style={buttonContainerStyle}>
          <button 
            style={btnStyle}
            onClick={() => handleDecrement(foodId)}
            onMouseOver={(e) => e.target.style.backgroundColor = '#d35400'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#e67e22'}
          >−</button>
          <span style={quantityStyle}>{quantities[foodId]}</span>
          <button 
            style={btnStyle}
            onClick={() => handleIncrement(foodId)}
            onMouseOver={(e) => e.target.style.backgroundColor = '#d35400'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#e67e22'}
          >+</button>
        </div>
      </div>
    </div>
  )

  return (
    <div id='menu-page' style={{
      backgroundColor: '#FFE8CC',
      minHeight: '100vh',
      width: '100%',
      transition: 'filter 0.3s ease'
    }}>
      <div style={{
        padding: '40px 20px',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        {/* Header */}
        <h1 style={{ textAlign: 'center', marginBottom: '40px', color: '#333' }}>Our Menu</h1>

        {/* Food Grid - 40 Windows */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '20px',
          justifyItems: 'stretch'
        }}>
        <FoodCardWindow foodId="food_1" foodName="Beans platter" price="Rs.1550" />
        <FoodCardWindow foodId="food_2" foodName="Butter Chicken" price="Rs.2300" />
        <FoodCardWindow foodId="food_3" foodName="Paneer Tikka" price="Rs.1500" />
        <FoodCardWindow foodId="food_4" foodName="Jumbo baked sausagous platter" price="Rs.2400" />
        <FoodCardWindow foodId="food_5" foodName="Samosa" price="Rs.500" />
        <FoodCardWindow foodId="food_6" foodName="Naan Bread" price="Rs.650" />
        <FoodCardWindow foodId="food_7" foodName="Chicken rapper" price="Rs.500" />
        <FoodCardWindow foodId="food_8" foodName="Kebab" price="Rs.300" />
        <FoodCardWindow foodId="food_9" foodName="Cheese Soup" price="Rs.700" />
        <FoodCardWindow foodId="food_10" foodName="Chow Mein" price="Rs.800" />
        <FoodCardWindow foodId="food_11" foodName="Strawberry jug" price="Rs.550" />
        <FoodCardWindow foodId="food_12" foodName="Ice cream scoops" price="Rs.550" />
        <FoodCardWindow foodId="food_13" foodName="Vegi Sandwitch" price="Rs.400" />
        <FoodCardWindow foodId="food_14" foodName="Ham Sandwitch" price="Rs.600" />
        <FoodCardWindow foodId="food_15" foodName="Egg Sandwitch" price="Rs.400" />
        <FoodCardWindow foodId="food_16" foodName="Submarine" price="Rs.360" />
        <FoodCardWindow foodId="food_17" foodName="Cupcake" price="Rs.340" />
        <FoodCardWindow foodId="food_18" foodName="Strawberry cheesecake" price="Rs.330" />
        <FoodCardWindow foodId="food_19" foodName="Saag Gosht" price="Rs.350" />
        <FoodCardWindow foodId="food_20" foodName="Dopiaza" price="Rs.310" />
        <FoodCardWindow foodId="food_21" foodName="Biryani Special" price="Rs.550" />
        <FoodCardWindow foodId="food_22" foodName="Achari Murgh" price="Rs.370" />
        <FoodCardWindow foodId="food_23" foodName="Laal Maas" price="Rs.390" />
        <FoodCardWindow foodId="food_24" foodName="Dhansak" price="Rs.320" />
        <FoodCardWindow foodId="food_25" foodName="Peshwari Naan" price="Rs.120" />
        <FoodCardWindow foodId="food_26" foodName="Tandoori Naan" price="Rs.110" />
        <FoodCardWindow foodId="food_27" foodName="Garlic Naan" price="Rs.105" />
        <FoodCardWindow foodId="food_28" foodName="Roti" price="Rs.30" />
        <FoodCardWindow foodId="food_29" foodName="Paratha" price="Rs.80" />
        <FoodCardWindow foodId="food_30" foodName="Raita" price="Rs.60" />
        <FoodCardWindow foodId="food_31" foodName="Lassi" price="Rs.90" />
        <FoodCardWindow foodId="food_32" foodName="Kheer" price="Rs.150" />
        <FoodCardWindow foodId="menu_1" foodName="Grilled Chicken" price="Rs.350" />
        <FoodCardWindow foodId="menu_2" foodName="Tandoori Prawns" price="Rs.400" />
        <FoodCardWindow foodId="menu_3" foodName="Malai Kofta" price="Rs.320" />
        <FoodCardWindow foodId="menu_4" foodName="Paneer Makhani" price="Rs.450" />
        <FoodCardWindow foodId="menu_5" foodName="Chicken Tikka Masala" price="Rs.380" />
        <FoodCardWindow foodId="menu_6" foodName="Lamb Rogan Josh" price="Rs.420" />
        <FoodCardWindow foodId="menu_7" foodName="Palak Paneer" price="Rs.390" />
        <FoodCardWindow foodId="menu_8" foodName="Shahi Tukda" price="Rs.360" />
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Menu