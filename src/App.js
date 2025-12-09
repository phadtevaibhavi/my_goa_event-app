import { BrowserRouter, Routes, Route } from "react-router-dom";

import navbar from "./components/navbar";
import home from "./pages/home";
import explore from "./pages/explore";
import About_Us from "./pages/about_us";
import contact_Us from "./pages/contact_us";
import Registration from "./pages/register";
import Sponsorship from "./pages/sponsorship";
import volunteer from "./pages/volunteer";
// import other pages...

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/home" element={<Home/>} />
        <Route path="/exlpore" element={<Explore/>} />
        <Route path="/about_us" element={<about_us/>} />
        <Route path="/contact_us" element={<contact_us />} />
        {/* ADD OTHER ROUTES HERE */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
