import './Header.css'
import { FaRegUser } from "react-icons/fa6";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { useState, useEffect } from 'react';

const Header = () => {
  const [scroll, setScroll] = useState(0)
  const [dropdown, setDropdown] = useState(false)

  useEffect(()=>{
    const handleScroll=()=>{
      setScroll(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)

    return ()=>{
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <div className={scroll? 'header' : 'header_container'}>
      <article className='header_wrapper'>
        <div className='header_text'>
          <h4>BECAUSE IT'S THE EARTH</h4>
        </div>
        <div className='header_list'>
          <div className='text'>SHOP</div>
          <div className='text'>ABOUT</div>
          <div className='text'>OUR IMPACT</div>
        </div>
        <div className='header_icon'>
          <FaRegUser style={{
            width: 25,
            height: 25,
            cursor: "pointer"
          }}/>
          <HiOutlineShoppingBag style={{
            width: 25,
            height: 25,
            cursor: "pointer",
            position: 'relative'
          }} onClick={()=>{
            setDropdown(!dropdown)
          }}/>
        </div>
      </article>
     {
      dropdown?  <div className='drop_down'>
        <div className='drop_down-top'>
          <h5>YOUR BAG</h5>
          <div className='close_btn' 
            onClick={()=>{
              setDropdown(false)
            }}
          >x</div>
        </div>
        <p>You are $32 away from FREE SHIPPING!</p>
        <div className='drop_down-medlle'>
            <h5>OOPS. YOUR BAG IS EMPTY.</h5>
            <p>Here's what's trending:</p>
            <div className='second'>
              <div className='second_pic'>
                <img src="https://bite-bits.myshopify.com/cdn/shop/files/pdp-product-card-desktop-the-daily-habits-kit_400x400.jpg?v=1700091811" alt="" />
              </div>
              <div className='second_text'>
                <h4>Daily Habits Kit</h4>
                <p>Everything you need to reset your routine and go plastic-free.</p>
                <button>Shop now</button>
              </div>
            </div>
            <div className='second'>
              <div className='second_pic'>
                <img src="https://bite-bits.myshopify.com/cdn/shop/files/pdp-product-card-desktop-the-daily-habits-kit_400x400.jpg?v=1700091811" alt="" />
              </div>
              <div className='second_text'>
                <h4>Toothpaste Bits Fluoride-Free</h4>
                <p>Our toothpaste alternative, made without harsh chemicals, plastics or fluoride.</p>
                <button>Shop now</button>
              </div>
            </div>
            <div className='second'>
              <div className='second_pic'>
                <img src="https://bite-bits.myshopify.com/cdn/shop/files/pdp-product-card-desktop-the-daily-habits-kit_400x400.jpg?v=1700091811" alt="" />
              </div>
              <div className='second_text'>
                <h4>Deodorant</h4>
                <p>Forever refillable and clinically-proven to keep you smelling as good as it looks.</p>
                <button>Shop now</button>
              </div>
            </div>
        </div>
          <div>
              <h3>Why not add?</h3>
          </div>
      </div> : null
     }
    </div>
  )
}

export default Header