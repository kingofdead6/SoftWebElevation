import CallToAction from '../../components/Home/CallToAction'
import Hero from '../../components/Home/Hero'
import Services from '../../components/Home/Services' 
import TechStack from '../../components/Home/TechStack'
import Testimonials from '../../components/Home/Testimonials'

const HomePage = () => {
 
  return (
    <div className="relative overflow-hidden min-h-screen bg-gradient-to-br from-[#020089] to-black ">
        <Hero /> 
        <Services />
        <TechStack />  
        <Testimonials />  
        <CallToAction />
      </div>
  )
}

export default HomePage