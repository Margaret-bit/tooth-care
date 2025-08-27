import './App.css'
import Header from './Components/Header/Header'
import Title from './Components/Title/Title'
import SubTitle from './Components/SubTitleCards/SubTitle'
import TheReview from './Components/ReviewPart/TheReview'
import Footer from './Components/Footer/Footer'
import CardsDisplay from './Components/CardsDisplay/Cards'
import SubInfo from './Components/Sub-Info/SubInfo'
import Seller from './Components/BestSeller/Seller'

const App = () => {
  return (
    <>
      <div className='app_container'>
        <div className='app_header-title-wrapper'>
          <div>
            <Header />
          </div>
          <div className='the-other_part'>
            <h1>It's time to<br/>brush better.</h1>
            <p>Clean up your routine with Toothpaste Bits. No plastic tubes, no harsh chemicals – just a better way to brush your teeth.</p>
            <button>Shop Now</button>
          </div>
        </div>
        <Title />
        <SubTitle />
        <TheReview />
        <CardsDisplay />
        <SubInfo />
        <Seller />
        <Footer />
      </div>
    </>  
  )
}

export default App