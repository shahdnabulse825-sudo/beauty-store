import './App.css'
import { Routes, Route } from 'react-router-dom'
import Navigation from './components/Navbar'
import ProductList from './components/ProductList'
import About from './components/About'
import Footer from './components/Footer'
import ProductDetails from './pages/ProductDetails'

function App() {
  return (
    <>
      <Navigation />

      <Routes>
        <Route path="/" element={<>
          <ProductList />
          <About />
        </>} />

        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App