import './SubInfo.css'
import { HiOutlineHandRaised } from "react-icons/hi2";
import { IoStarOutline } from "react-icons/io5";
import { FaUserFriends } from "react-icons/fa";
import { BsSuitcase } from "react-icons/bs";
import { IoEarth } from "react-icons/io5";
import { AiOutlineStop } from "react-icons/ai";

const SubInfo = () => {
  return (
    <div className='sub_content'>
      <h2>Why Bits Are Better</h2>
      <div className='subContent'>
        <div className='subContent_left'>
          <div className='first'>
            <HiOutlineHandRaised 
              style={{
                width: 50,
                height: 50
              }}
            />
            <h5>PERFECTLY PORTIONED</h5>
            <p>Stop wasting money by using more toothpaste than you need</p>
          </div>
          <div className='first'>
            <IoStarOutline 
              style={{
                width: 50,
                height: 50
              }}
            />
            <h5>BETTER-FOR-YOU FORMULATION</h5>
            <p>Stop wasting money by using more toothpaste than you need</p>
          </div>
          <div className='first'>
            <FaUserFriends 
              style={{
                width: 50,
                height: 50
              }}
            />
            <h5>SINK-FRIENDLY</h5>
            <p>Our tablets leave less mess in your sink because no glycerine – what makes most toothpaste, paste – means no sticky goop.</p>
          </div>
        </div>
        <div className='subContent_middle'>
          <div className='image_container'>
            <img src="https://bitetoothpastebits.com/cdn/shop/files/BITE_MARCH_2023_03_0072_1.png?v=1700159655&width=2000" alt="" />
          </div>
        </div>
        <div className='subContent_right'>
          <div className='first'>
            <BsSuitcase 
              style={{
                width: 50,
                height: 50
              }}
            />
            <h5>SUITCASE SAFE</h5>
            <p>No more toothpaste explosions in your bag. Just throw a few Bits in your pack and you’re good to go</p>
          </div>
          <div className='first'>
            <IoEarth 
              style={{
                width: 50,
                height: 50
              }}
            />
            <h5>EARTH-FRIENDLY</h5>
            <p>Infinitely refillable with no plastic toothpaste tubes, our Bits are better for our earth and oceans.</p>
          </div>
          <div className='first'>
            <AiOutlineStop 
              style={{
                width: 50,
                height: 50
              }}
            />
            <h5>Stops the spread of Bacteria</h5>
            <p>The top of a toothpaste tube can transfer bacteria from your partners brush to your mouth. Our Bits can stop the spread.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SubInfo