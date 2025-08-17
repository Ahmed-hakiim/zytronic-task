import HeroSection from '../components/HeroSection'
import BookingForm from '../components/BookingForm'
import AboutSection from '../components/AboutSection'
import RoomSuitesSection from '../components/RoomSuitesSection'
import HotelServicesSection from '../components/HotelServicesSection'
import FoodDrinkSection from '../components/FoodDrinkSection'
import SpecialOffersSection from '../components/SpecialOffersSection'
import TestimonialSection from '../components/TestimonialSection'
import StaffSection from '../components/StaffSection'
import HotelNewsSection from '../components/HotelNewsSection'
import InstagramFeed from '../components/InstagramFeed'
import Footer from '../components/Footer'

function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <BookingForm />
      <AboutSection />
      <RoomSuitesSection />
      <HotelServicesSection />
      <FoodDrinkSection />
      <SpecialOffersSection />
      <TestimonialSection />
      <StaffSection />
      <HotelNewsSection />
      <InstagramFeed />
      <Footer />
    </div>
  )
}

export default Home 