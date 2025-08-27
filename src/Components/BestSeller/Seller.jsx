import './Seller.css'

const Seller = () => {
  return (
    <div className='seller_content'>
      <h2>Shop Best Sellers</h2>
      <div className='seller_cards'>
        <div className='boxes'>
          <h4>Toothpaste Bits<br/>Fluoride-Free</h4>
          <div className='boxes_pic'></div>
          <button>ADD TO BAG</button>
        </div>
        <div className='boxes'>
          <h4>Toothpaste Bits <br/>with Fluoride</h4>
          <div className='boxes_pic boxes1'></div>
          <button>ADD TO BAG</button>
        </div>
        <div className='boxes'>
          <h4>Deodorant Set</h4>
          <div className='boxes_pic boxes2'></div>
          <button>ADD TO BAG</button>
        </div>
        <div className='boxes'>
          <h4>Mouthwash Bits</h4>
          <div className='boxes_pic boxes3'></div>
          <button>ADD TO BAG</button>
        </div>
      </div>
    </div>
  )
}

export default Seller