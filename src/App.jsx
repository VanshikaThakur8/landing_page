import './App.css'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import SectionTwo from './components/SectionTwo.jsx'
import BlogSection from './components/BlogSection.jsx'
import SectionThree from './components/SectionThree.jsx'
import Footer from './components/Footer.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NextPage from './pages/NextPage.jsx'

function App() {
  return (
    <BrowserRouter>
      <div className="page">
        <Header />
        <Routes>
          <Route
            path="/"
            element={(
              <>
                <Hero />
                <SectionTwo />
                <BlogSection />
                <SectionThree />
                <Footer />
              </>
            )}
          />
          <Route path="/next" element={<NextPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
