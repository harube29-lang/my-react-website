import { Routes, Route } from 'react-router-dom'
import Box from '@mui/material/Box'
import NavBar from './components/NavBar/NavBar'
import ScrollToTop from './components/ScrollToTop'
import ScrollButtons from './components/ScrollButtons'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ProjectsPage from './pages/ProjectsPage'
import ProjectDetailPage from './pages/ProjectDetailPage'
import { PortfolioProvider } from './context/PortfolioContext'
import './App.css'

const App = () => {
  return (
    <PortfolioProvider>
      <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <ScrollToTop />
        <NavBar />
        <Box component="main" sx={{ flex: 1 }}>
          <Routes>
            <Route path="/"         element={<HomePage />} />
            <Route path="/about"    element={<AboutPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          </Routes>
        </Box>
        <ScrollButtons />
      </Box>
    </PortfolioProvider>
  )
}

export default App
