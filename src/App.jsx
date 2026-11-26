import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollManager from './components/ScrollManager'
import Seo from './components/Seo'
import Home from './pages/Home'
import Products from './pages/Products'
import About from './pages/About'
import Contact from './pages/Contact'

function AppContent() {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollManager />
      <Seo />
      <Navbar />
      <main key={location.pathname} className="flex-grow pt-[72px] page-enter">
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/produtos" element={<Products />} />
          <Route path="/sobre" element={<About />} />
          <Route path="/contato" element={<Contact />} />
          {/* endereços antigos (links já compartilhados) */}
          <Route path="/products" element={<Navigate to="/produtos" replace />} />
          <Route path="/about" element={<Navigate to="/sobre" replace />} />
          <Route path="/contact" element={<Navigate to="/contato" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App
