import { BrowserRouter, Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import PropertyDetails from './pages/PropertyDetails'
import Home from './pages/Home'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path='/property-details' element={<PropertyDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
