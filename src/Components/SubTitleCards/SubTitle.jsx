import './SubTitle.css'

const SubTitle = () => {
  return (
    <div className='subtile_container'>
      <h2>How To Use</h2>
      <div className='subtitle_cards'>
        <div className='card1'>
          <div className='card01'>
             <img src='https://bitetoothpastebits.com/cdn/shop/files/jpeg-optimizer_2024.07.01_homepage_howto_step1_desktop_2.jpg?v=1719862118&width=939' alt='' />
          </div>
          <div className='card01_text'>
            <h5>Grab a Toothpaste Bit</h5>
            <p>A single Bit is all you need each time</p>
          </div>
        </div>
        <div className='card1'>
          <div className='card01'>
            <img src='https://bitetoothpastebits.com/cdn/shop/files/2024.07.01_homepage_howto_step2_desktop_1_-optimized.jpg?v=1719614397&width=936' alt='' />
          </div>
          <div className='card01_text'>
            <h5>Chew your Bit</h5>
            <p>A soft paste will form in your mouth</p>
          </div>
        </div>
        <div className='card1'>
          <div className='card01'>
             <img src='https://bitetoothpastebits.com/cdn/shop/files/2024.07.01_homepage_howto_step3_desktop_1_-optimized.jpg?v=1719614439&width=936' alt='' />
          </div>
          <div className='card01_text'>
            <h5>Brush with a wet Toothbrush</h5>
            <p>it'll form up just like regular Toothpaste</p>
          </div>
        </div>
      </div>
      <button>SHOP NOW</button>
    </div>
  )
}

export default SubTitle