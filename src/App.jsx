import { Suspense } from 'react'
import './App.css'
import CountomNavbar from './Components/Navbar/CountomNavbar'
import DasyNavbar from './Components/Navbar/DasyNavbar'
import PricingCards from './Components/PricingCards/PricingCards'


const pricingCardData = fetch('./PricingData.json').then(res => res.json())
function App() {

  return (
    <>
      <CountomNavbar></CountomNavbar>
      <Suspense fallback={<span className="loading loading-bars loading-xl"></span>}>
        <PricingCards pricingCardData={pricingCardData}></PricingCards>
      </Suspense>
    </>
  )
}

export default App
