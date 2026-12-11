import react from 'react'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Wardrobe from './pages/Wardrobe'
import BeautyOrganizer from './pages/BeautyOrganizer'
import IngredientChecker from './pages/IngredientChecker'
import Register from './pages/Register'
import PageNotFound from './pages/PageNotFound'
import Login from './pages/Login'
import Settings from './pages/Settings'
import Outfits from './pages/Outfits'
import BeautyInput from './pages/BeautyInput'
import Dashboard from './pages/Dashboard'
import BeautyFav from './pages/BeautyFav'
import BeautyFreq from './pages/BeautyFreq'
import BeautyExport from './pages/BeautyExport'
import IngredientDetails from './pages/IngredientDetails'
import WardrobeInput from './pages/WardrobeInput'
import WardrobeFav from './pages/WardrobeFav'
import WardFreq from './pages/WardFreq'
import WardrobeExport from './pages/WardrobeExport'
import WardrobeCal from './pages/WardrobeCal'
import BeautyCal from './pages/BeautyCal'


function App() {
  

  return (
    <>
      <Header/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/wardrobe/:userId" element={<Wardrobe/>}/>
          <Route path="/wardrobeinput" element={<WardrobeInput/>}/>
        <Route path="/wardrobefavourites/:userId" element={<WardrobeFav />} />
         <Route path="/wardrobecal/:userId" element={<WardrobeCal />} />
        <Route path="/wardrobefrequently-used/:userId" element={<WardFreq/>} />
         <Route path="/wardrobereport/:userId" element={<WardrobeExport/>} />
        <Route path="/checker" element={<IngredientChecker/>}/>
        <Route path="/ingredient-details/:id" element={<IngredientDetails />} />
        <Route path="/products/:userId" element={<BeautyOrganizer/>}/>
        <Route path="/productsinput" element={<BeautyInput/>}/>
        <Route path="/favourites/:userId" element={<BeautyFav />} />
        <Route path="/frequently-used/:userId" element={<BeautyFreq/>} />
         <Route path="/beautycal/:userId" element={<BeautyCal />} />
         <Route path="/productreport/:userId" element={<BeautyExport/>} />
        <Route path="/outfits/:userId" element={<Outfits/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/dashboard/:userId" element={<Dashboard/>}/>
        <Route path="/settings" element={<Settings/>}/>
        <Route path="/*" element={<PageNotFound/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
