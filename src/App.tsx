import Navbar from "./components/Navbar"
import Introduction from "./components/Introduction"
import CallSection from "./components/CallSection"
import Services from "./components/Services"
import Instagram from "./components/Instagram"
import Footer from "./components/Footer"

const App = () => {
  return (
    <>
      <Navbar />
      <main className="flex h-full w-full flex-col items-center justify-center">
        <Introduction />
        <CallSection />
        <Services />
        <Instagram />
        <Footer />
      </main>
    </>
  )
}

export default App
