import './Review.css'
import { useState, useEffect } from 'react';

const TheReview = () => {
  const arrPic = [
    {
      title: 'I have been using Bits for a year now, and I am very happy with them. My dental hygienist is too! I highly recommend them!',
      name: 'Amos Leo',
      rating: 4,
      image: 'https://bitetoothpastebits.com/cdn/shop/files/homepage-ugc-review-5.jpg?v=1700115404&width=1100',
    },
    {
      title: 'I love the sustainable packaging and my teeth have gotten whiter since using this toothpaste. Easy to travel with!',
      name: 'Amos L',
      rating: 5,
      image: 'https://bitetoothpastebits.com/cdn/shop/files/homepage-ugc-review-2.jpg?v=1700115405&width=1100',
    },
    {
      title: 'I have been using Bits for a year now, and I am very happy with them. My dental hygienist is too! I highly recommend them!',
      name: 'Amos Amadi',
      rating: 5,
      image: 'https://bitetoothpastebits.com/cdn/shop/files/homepage-ugc-review-4.jpg?v=1700115404&width=1100',
    },
    {
      title: 'I have been using Bits for a year now, and I am very happy with them. My dental hygienist is too! I highly recommend them!',
      name: 'Bobby E',
      rating: 3,
      image: 'https://bitetoothpastebits.com/cdn/shop/files/homepage-ugc-review-1.jpg?v=1700115404&width=1100',
    },
  ]

 const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % arrPic.length);
    }, 5000); 

    return () => clearInterval(interval); 
  }, []);

  const { title, name, rating, image } = arrPic[index];


  return (
    <div className='review_content'>
      <h2>21,000+ Reviews For A Reason</h2>
      <div className='review_carousel'>
        <div className='carousel_container'>
          <div className='carousel_text'>
            <h4>{title}</h4>
            <div>
              <h5>{name}</h5>
              <div>{"⭐".repeat(rating)}</div>
            </div>
          </div>
          <div className='carousel_image'>
            <img src={image} alt="" />
          </div>
        </div>
      </div>
      <button>READ ALL REVIEWS</button>
    </div>
  )
}

export default TheReview