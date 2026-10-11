import AboutUs from '../../components/AboutUs/AboutUs'
import OurProcess from '../../components/AboutUs/OurProcess'
import WhyChooseUs from '../../components/AboutUs/WhyChooseUs'
import FAQ from '../../components/AboutUs/faqs'
import CallToAction from '../../components/Home/CallToAction'
import PageHero from '../../components/ui/PageHero'
import { useLang } from '../../components/context/useLang'
import { usePageTitle } from '../../components/ui/usePageTitle'

const AboutUsPage = () => {
  const { t } = useLang()
  usePageTitle(t.navbar.aboutUs)

  return (
    <>
      <PageHero
        eyebrow={t.common.eyebrows.about}
        title={t.aboutUs.title}
        highlight={t.aboutUs.titleHighlight}
        image="https://res.cloudinary.com/dtwa3lxdk/image/upload/v1750716685/AboutUsBg_y6n5fu.jpg"
      />
      <AboutUs />
      <OurProcess />
      <WhyChooseUs />
      <FAQ />
      <CallToAction />
    </>
  )
}

export default AboutUsPage
