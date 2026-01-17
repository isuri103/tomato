import Footer from '../components/footer/footer'
import '../components/footer/footer.css'
import './MobileApp.css'
import { assets } from '../assets/assets'

const PlayStoreIcon = () => (
  <svg width="22" height="22" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
    <path fill="#34a853" d="M325 234 104 18c-5-4-11-7-17-9l248 257z"/>
    <path fill="#4285f4" d="M104 18a29 29 0 0 0-12 23v430a29 29 0 0 0 12 23l248-257z"/>
    <path fill="#fbbc04" d="M456 226 377 182l-104 106 104 105 79-44c29-16 29-58 0-76z"/>
    <path fill="#ea4335" d="M104 494c6-2 12-5 17-9l204-206-52-53z"/>
  </svg>
)

const AppStoreIcon = () => (
  <svg width="22" height="22" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
    <path fill="#2c2c2c" d="M318.7 268.7c-.3-37.3 16.4-65.6 50-86.3-18.8-27-47.2-42-84.9-44.9-35.6-2.8-74.7 21-88.7 21-14.6 0-48-20.3-74.4-19.8-38.3.6-72.8 22.3-92.3 56.7-39.4 68.3-10.1 169 28.3 224.3 18.7 27 41 57.1 70.4 55.9 28.2-1.1 38.9-18 73-18 33.7 0 43.3 18 73.4 17.5 30.4-.5 49.5-27.5 68-54.7 21.3-31.2 30.1-61.3 30.4-62.8-.6-.3-58.3-22.5-58.8-88.9zM260.3 76.2c16.1-19.6 26.9-46.8 24-74.2-23.2.9-51.5 15.5-67.9 35.1-14.9 17.2-27.9 44.6-24.4 71.1 25.9 2 52.4-13.2 68.3-32z"/>
  </svg>
)

const MobileApp = () => {
  return (
    <>
      <div className="mobile-app-page">
        <div className="mobile-app-container">
          <div className="mobile-hero">
            <div className="mobile-hero-content">
              <h1>Your food, on the go</h1>
              <p>
                Track orders live, reorder favorites in one tap, and discover nearby picks tailored to you. Our app keeps every meal just a swipe away.
              </p>
              <div className="download-actions">
                <a className="store-button" href="#" aria-label="Get it on Google Play">
                  <PlayStoreIcon />
                  <div>
                    <div className="store-pill">Android</div>
                    <div>Get it on Google Play</div>
                  </div>
                </a>
                <a className="store-button" href="#" aria-label="Download on the App Store">
                  <AppStoreIcon />
                  <div>
                    <div className="store-pill">iOS</div>
                    <div>Download on the App Store</div>
                  </div>
                </a>
              </div>
            </div>
            <div className="mobile-visual">
              <img src={assets.burchips} alt="Mobile app preview" />
            </div>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <h3>Live order tracking</h3>
              <p>See every step from kitchen to doorstep with real-time status updates.</p>
            </div>
            <div className="feature-card">
              <h3>Smart reorders</h3>
              <p>Reorder your favorites instantly and schedule ahead for busy days.</p>
            </div>
            <div className="feature-card">
              <h3>Personalized picks</h3>
              <p>Get recommendations based on your taste, time, and location.</p>
            </div>
            <div className="feature-card">
              <h3>Secure checkout</h3>
              <p>Fast, secure payments with saved cards and cash-on-delivery options.</p>
            </div>
          </div>

          <div className="steps-card">
            <h2>How it works</h2>
            <div className="steps-list">
              <div className="step-item">1. Install the app from your store</div>
              <div className="step-item">2. Sign in and set your location</div>
              <div className="step-item">3. Browse menus and add to cart</div>
              <div className="step-item">4. Track your order live</div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default MobileApp