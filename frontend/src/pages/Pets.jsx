import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

export default function Pets() {
  const [pets, setPets] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    adopted: 'false',
    species: '',
    search: ''
  })

  useEffect(() => {
    fetchPets()
  }, [filters])

  const fetchPets = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (filters.adopted) params.append('adopted', filters.adopted)
      if (filters.species) params.append('species', filters.species)
      if (filters.search) params.append('search', filters.search)

      const response = await axios.get(`/api/pets?${params.toString()}`)
      setPets(response.data)
    } catch (error) {
      console.error('Erro ao buscar pets:', error)
    } finally {
      setLoading(false)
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
        <h1 className="text-4xl font-bold mb-8 text-center">Pets Disponíveis para Adoção</h1>

        {/* Filtros */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Buscar
              </label>
              <input
                type="text"
                className="input-field"
                placeholder="Nome ou descrição..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Espécie
              </label>
              <select
                className="input-field"
                value={filters.species}
                onChange={(e) => setFilters({ ...filters, species: e.target.value })}
              >
                <option value="">Todas</option>
                <option value="cachorro">Cachorro</option>
                <option value="gato">Gato</option>
                <option value="passaro">Pássaro</option>
                <option value="coelho">Coelho</option>
                <option value="outro">Outro</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                className="input-field"
                value={filters.adopted}
                onChange={(e) => setFilters({ ...filters, adopted: e.target.value })}
              >
                <option value="false">Disponíveis</option>
                <option value="true">Adotados</option>
                <option value="">Todos</option>
              </select>
            </div>
          </div>
        </div>

        {/* Grid de Pets */}
        {pets.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">Nenhum pet encontrado</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pets.map((pet) => (
              <Link
                key={pet.id}
                to={`/pets/${pet.id}`}
                className="card group"
              >
                <div className="relative h-64 bg-gradient-to-br from-primary-100 to-primary-200 overflow-hidden">
                  {pet.image ? (
                    <img
                      src={pet.image}
                      alt={pet.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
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
                    {pet.breed && (
                      <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                        {pet.breed}
                      </span>
                    )}
                    {pet.age && (
                      <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                        {pet.age}
                      </span>
                    )}
                  </div>
                  {pet.description && (
                    <p className="text-gray-600 text-sm line-clamp-2">{pet.description}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
