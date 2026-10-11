import ServicesOverview from '../../components/Services/ServicesOverview'
import OurServices from '../../components/Services/OurServices'
import AdditionalServices from '../../components/Services/AdditionalServices'
import CallToAction from '../../components/Home/CallToAction'
import { useLang } from '../../components/context/useLang'
import { usePageTitle } from '../../components/ui/usePageTitle'

const ServicesPage = () => {
  const { t } = useLang()
  usePageTitle(t.navbar.services)

  return (
    <>
      <ServicesOverview />
      <OurServices />
      <AdditionalServices />
      <CallToAction />
    </>
  )
}

export default ServicesPage
