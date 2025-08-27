import './Footer.css'

const Footer = () => {
  return (
    <div className='footer_container'>
      <div className='footer_right'>
        <h4>STAY IN THE KNOW</h4>
        <h5>Sign up for 10% off your first order.</h5>
        <div className='footer_right-inputsec'>
          <input type="text" placeholder='Enter email address' />
          <div className='the_text'>Subscribe</div>
        </div>
      </div>
      <div className='footer_left'>
        <div className='footer_info'>
          <div className='footer_shop'>
            <h4>SHOP</h4>
            <ul>
              <li>All Products</li>
              <li>Oral Care</li>
              <li>Body</li>
              <li>Sets</li>
            </ul>
          </div>
          <div className='footer_learn'>
            <h4>LEARN</h4>
            <ul>
              <li>Ingredients</li>
              <li>Sustainability</li>
              <li>About Us</li>
              <li>Store Locator</li>
            </ul>
          </div>
          <div className='footer_Help'>
            <h4>HELP</h4>
            <ul>
              <li>Account</li>
              <li>Wholesale</li>
              <li>Affiliate Programe</li>
              <li>FAQs</li>
              <li>Sitemap</li>
              <li>Contact Us</li>
            </ul>
          </div>
          <div className='footer_follow'>
            <h4>FOLLOW</h4>
            <ul>
              <li>Instagram</li>
              <li>Tiktok</li>
              <li>Twitter</li>
              <li>Facebook</li>
            </ul>
          </div>
        </div>
        <div className='footer_bottom'>
          <p>© 2025 Bite. All Rights Reserved.</p>
        </div>
      </div>
    </div>
  )
}

export default Footer