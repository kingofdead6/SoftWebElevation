import ContactUs from '../../components/Contact/ContactUs'
import ContactUsForm from '../../components/Contact/ContactUsForm'
import { useLang } from '../../components/context/useLang'
import { usePageTitle } from '../../components/ui/usePageTitle'

const ContactUsPage = () => {
  const { t } = useLang()
  usePageTitle(t.navbar.contactUs)

  return (
    <>
      <ContactUs />
      <ContactUsForm />
    </>
  )
}

export default ContactUsPage
