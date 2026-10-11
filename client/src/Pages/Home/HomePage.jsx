import CallToAction from '../../components/Home/CallToAction'
import Hero from '../../components/Home/Hero'
import Services from '../../components/Home/services'
import ServicesTicker from '../../components/Home/ServicesTicker'
import TechStack from '../../components/Home/TechStack'
import Testimonials from '../../components/Home/Testimonials'
import WorkScroll from '../../components/Home/WorkScroll'
import { usePageTitle } from '../../components/ui/usePageTitle'

const HomePage = () => {
  usePageTitle()

  return (
    <>
      <Hero />
      <ServicesTicker />
      <Services />
      <WorkScroll />
      <div className="h-4 sm:h-6" />
      <TechStack />
      <div className="h-4 sm:h-6" />
      <Testimonials />
      <CallToAction index={5} />
    </>
  )
}

export default HomePage
