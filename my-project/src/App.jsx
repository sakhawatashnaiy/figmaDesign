import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom"
import Navbar from "./components/layout/Navbar"
import Footer from "./components/layout/Footer"
import Home from "./pages/Home"
import OurStory from "./pages/OurStory"
import Profician from "./pages/Profician"
import SelfServices from "./pages/SelfServices"
import Benefits from "./pages/Benefits"
import LifeAtDmac from "./pages/LifeAtDmac"
import NotFound from "./pages/NotFound"


function SiteLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-dark text-white">
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="font-sans">
        <Routes>
          <Route element={<SiteLayout />}>
            <Route index element={<Home />} />
            <Route path="our-story" element={<OurStory />} />
            <Route path="profician" element={<Profician />} />
            <Route path="self-services" element={<SelfServices />} />
            <Route path="benefits" element={<Benefits />} />
            <Route path="life-at-dmac" element={<LifeAtDmac />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  )
}
