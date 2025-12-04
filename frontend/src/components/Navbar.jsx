import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl">🐾</span>
            <span className="text-xl font-bold text-primary-600">Adote um Pet</span>
          </Link>

          <div className="flex items-center space-x-4">
            <Link 
              to="/pets" 
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              Ver Pets
            </Link>
            
            {user ? (
              <>
                <Link 
                  to="/my-pets" 
                  className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
                >
                  Meus Pets
                </Link>
                <Link 
                  to="/add-pet" 
                  className="btn-primary text-sm"
                >
                  + Adicionar Pet
                </Link>
                <Link 
                  to="/profile" 
                  className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
                >
                  {user.name}
                </Link>
                <button 
                  onClick={handleLogout}
                  className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
                >
                  Sair
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/login" 
                  className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
                >
                  Entrar
                </Link>
                <Link 
                  to="/register" 
                  className="btn-primary text-sm"
                >
                  Cadastrar
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
