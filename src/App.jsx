import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Products from './Components/products'
import ProductDetails from './Components/Productdetail'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Products/>} />
          <Route path="/products/:id" element = {<ProductDetails/>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
