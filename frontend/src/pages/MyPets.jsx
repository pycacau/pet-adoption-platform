import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'

export default function MyPets() {
  const { user } = useAuth()
  const [pets, setPets] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPets()
  }, [])

  const fetchPets = async () => {
    try {
      const response = await axios.get('/api/users/me/pets')
      setPets(response.data)
    } catch (error) {
      console.error('Erro ao buscar pets:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja deletar este pet?')) {
      return
    }

    try {
      await axios.delete(`/api/pets/${id}`)
      fetchPets()
    } catch (error) {
      alert(error.response?.data?.error || 'Erro ao deletar pet')
    }
  }

  const getSpeciesEmoji = (species) => {
    const emojis = {
      'cachorro': '🐕',
      'gato': '🐈',
      'passaro': '🐦',
      'coelho': '🐰',
      'outro': '🐾'
    }
    return emojis[species?.toLowerCase()] || '🐾'
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Meus Pets</h1>
          <Link to="/add-pet" className="btn-primary">
            + Adicionar Pet
          </Link>
        </div>

        {pets.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <p className="text-xl text-gray-600 mb-4">Você ainda não cadastrou nenhum pet</p>
            <Link to="/add-pet" className="btn-primary">
              Adicionar Primeiro Pet
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pets.map((pet) => (
              <div key={pet.id} className="card">
                <div className="relative h-64 bg-gradient-to-br from-primary-100 to-primary-200 overflow-hidden">
                  {pet.image ? (
                    <img
                      src={pet.image}
                      alt={pet.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-8xl">
                      {getSpeciesEmoji(pet.species)}
                    </div>
                  )}
                  {pet.adopted && (
                    <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Adotado
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{pet.name}</h3>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm">
                      {pet.species}
                    </span>
                    {pet.adopted && (
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                        Adotado
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Link
                      to={`/pets/${pet.id}`}
                      className="flex-1 btn-secondary text-center text-sm"
                    >
                      Ver Detalhes
                    </Link>
                    <Link
                      to={`/edit-pet/${pet.id}`}
                      className="flex-1 btn-primary text-center text-sm"
                    >
                      Editar
                    </Link>
                    <button
                      onClick={() => handleDelete(pet.id)}
                      className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm"
                    >
                      Deletar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
