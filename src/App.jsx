import { Route, Routes } from 'react-router-dom'
import './css/App.css'
import Home from './pages/Home'
import Favourites from './pages/Favourites'
import Navbar from './componens/Navbar'
import { MovieProvider } from './context/MovieContext'

function App() {

  return (
    
      <MovieProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favourites" element={<Favourites />} />
        </Routes>
      </MovieProvider>

  )
}


export default App
