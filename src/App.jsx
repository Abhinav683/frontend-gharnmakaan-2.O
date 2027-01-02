import { BrowserRouter, Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import PropertyDetails from './pages/PropertyDetails'
import SearchPage from './pages/search/SearchPage'
import Home from './pages/Home'
import PostPropertyPage from './pages/PostPropertyPage'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path='/property-details' element={<PropertyDetails />} />
           <Route path='/search' element={<SearchPage  />} />
           <Route path="/post-property" element={<PostPropertyPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
