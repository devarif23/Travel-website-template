import DealsDiscounts from "../../component/DealsDiscounts"
import Destination from "../../component/Destination"
import Hero from "../../component/Hero"
import Newsletter from "../../component/Newsletter"
import PerfectPlace from "../../component/PerfectPlace"
import PopularTours from "../../component/PopularTours"
import WhyChooseUs from "../../component/WhyChooseUs"
// import PopularPackages from "../../component/PopularPackages"
function Home() {
  return (
    <div>
      <Hero/>
      <PopularTours/>
      <Destination/>
      <WhyChooseUs/>
      <DealsDiscounts/>
      <PerfectPlace/>
      <Newsletter/>
    </div>
  )
}
export default Home