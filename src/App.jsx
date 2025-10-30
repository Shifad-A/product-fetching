import { Route,Routes } from 'react-router-dom'
import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Landing from './pages/Landing'
import Products from './pages/Products'
import ViewProducts from './pages/ViewProducts'
import PageNotFound from './pages/PageNotFound'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
        <Routes>
          <Route path='/' element={<Landing/>}/>
          <Route path='/products' element={<Products/>}/>
          <Route path='/viewProducts/:id' element={<ViewProducts/>}/>
          <Route path='*' element={<PageNotFound/>}/>
        </Routes>
      <Footer/>
    </>
  )
}

export default App
