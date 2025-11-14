import {BrowserRouter, Route, Routes} from "react-router-dom"
import './App.css'
import Home from './Pages/Home'
import Nav from "./Component/Nav"
import Shop from "./Component/Shop"
import CartPage from "./Pages/CartPage"


function App() {


  return (
    <>
    <BrowserRouter>
    <Nav/>
    <Routes>
      <Route path="/" element={<Home/>} /> 
      <Route path="/shop" element={<Shop/>} />
      <Route path="/cart" element={<CartPage/>}/>
    </Routes>
    {/* footer */}
    </BrowserRouter>
    </>
  )
}

export default App
