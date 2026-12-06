import Navbar from './Navbar.jsx'
import HeroSection from './HeroSection.jsx'
import AboutUs from './AboutUs.jsx'
import ServiceList from './ServiceList.jsx'
import ApproachList from './ApproachList.jsx'
import Why from './Why.jsx'
import Gallery from './Gallery.jsx'
import Enquiry from './Enquiry.jsx'
import Contact from './Contact.jsx'
import Footer from './Footer.jsx'

  const educator = {
    name: "Anitha S",
    qualification: "B.Sc., Special B.Ed. (MR)"
  };

  const gallery = {
    img: "/og-image.jpg"
  }

  const contactDatas = {
    phone: "7540038692",
    secondary: "9578289852",
    address: "Saratha Nagar, Pookkollai Rd, Mannargudi, Tamil Nadu 614001",
    hours: "10:00 AM – 4:00 PM, Monday to Saturday (closed on Sundays)",
    map: "https://maps.google.com/maps?cid=5221187647877151739&z=18&hl=en&output=embed",
    mapLink: "https://maps.app.goo.gl/UupP8A5MFM8TM8c17"
  }

function App() {

  return (
    <>
      <Navbar />
      <HeroSection phone={contactDatas.phone}/>
      <AboutUs educatorName={educator.name} educatorQualification={educator.qualification} />
      <ServiceList />
      <ApproachList />
      <Why />
      <Gallery img={gallery.img} />
      <Enquiry phone={contactDatas.phone} />
      <Contact data={contactDatas} />
      <Footer data={contactDatas} />
    </>
  )
}

export default App
