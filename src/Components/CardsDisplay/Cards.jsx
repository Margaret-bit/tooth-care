import './Cards.css'

const Cards = () => {
  return (
    <div className='card_content'>
      <h2>Shop By Category</h2>
      <div className='card_area'>
        <div className='box'>
          <h3>TOOTHPASTE BITS</h3>
          <button>SHOP NOW</button>
        </div>
        <div className='box box1'>
          <h3>ORAL CARE</h3>
          <button>SHOP NOW</button>
        </div>
        <div className='box box2'>
          <h3>SETS</h3>
          <button>SHOP NOW</button>
        </div>
        <div className='box box3'>
          <h3>BODY CARE</h3>
          <button>SHOP NOW</button>
        </div>
      </div>
    </div>
  )
}

export default Cards