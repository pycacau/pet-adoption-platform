import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Pets from './pages/Pets'
import PetDetail from './pages/PetDetail'
import MyPets from './pages/MyPets'
import AddPet from './pages/AddPet'
import EditPet from './pages/EditPet'
import Profile from './pages/Profile'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/pets" element={<Pets />} />
            <Route path="/pets/:id" element={<PetDetail />} />
            <Route 
              path="/my-pets" 
              element={
                <ProtectedRoute>
                  <MyPets />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/add-pet" 
              element={
                <ProtectedRoute>
                  <AddPet />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/edit-pet/:id" 
              element={
                <ProtectedRoute>
                  <EditPet />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/profile" 
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } 
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App
