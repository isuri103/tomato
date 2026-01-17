import { assets } from '../assets/assets'
import Footer from '../components/footer/footer'
import '../components/footer/footer.css'
import './Home.css'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <>
      <div 
        className="hero-section"
        style={{ backgroundImage: `url(${assets.header_img})` }}
      >
        <div className="hero-content">
          <h1>Order your favourite</h1>
          <h1>meal here...</h1>
          <p>Delicious food delivered to your doorstep.</p>
          <p>"Tomato is your go-to online food delivery restaurant, serving fresh, flavorful meals straight to your doorstep. From quick bites to hearty favorites, we prepare every dish with quality ingredients and deliver it hot, fast, and hassle-free—because great food should always be just a click away."</p>
          <Link to="/menu" className="cta-button">Browse Menu</Link>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Home