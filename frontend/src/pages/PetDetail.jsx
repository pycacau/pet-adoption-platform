import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'

export default function PetDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [pet, setPet] = useState(null)
  const [loading, setLoading] = useState(true)
  const [adopting, setAdopting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    fetchPet()
  }, [id])

  const fetchPet = async () => {
    try {
      const response = await axios.get(`/api/pets/${id}`)
      setPet(response.data)
    } catch (error) {
      console.error('Erro ao buscar pet:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAdopt = async () => {
    if (!user) {
      navigate('/login')
      return
    }

    if (!window.confirm('Tem certeza que deseja adotar este pet?')) {
      return
    }

    try {
      setAdopting(true)
      setError('')
      await axios.post(`/api/pets/${id}/adopt`)
      setSuccess('Pet adotado com sucesso!')
      fetchPet()
    } catch (error) {
      setError(error.response?.data?.error || 'Erro ao adotar pet')
    } finally {
      setAdopting(false)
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

  if (!pet) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">Pet não encontrado</p>
          <Link to="/pets" className="btn-primary">
            Voltar para lista
          </Link>
        </div>
      </div>
    )
  }

  const isOwner = user && pet.ownerId === user.id

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <Link to="/pets" className="text-primary-600 hover:text-primary-700 mb-4 inline-block">
          ← Voltar para lista
        </Link>

        <div className="card overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2">
              <div className="h-96 bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                {pet.image ? (
                  <img
                    src={pet.image}
                    alt={pet.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-9xl">
                    {getSpeciesEmoji(pet.species)}
                  </div>
                )}
              </div>
            </div>
            <div className="md:w-1/2 p-8">
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-3xl font-bold">{pet.name}</h1>
                {pet.adopted && (
                  <span className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    Adotado
                  </span>
                )}
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <span className="font-semibold">Espécie:</span> {pet.species}
                </div>
                {pet.breed && (
                  <div>
                    <span className="font-semibold">Raça:</span> {pet.breed}
                  </div>
                )}
                {pet.age && (
                  <div>
                    <span className="font-semibold">Idade:</span> {pet.age}
                  </div>
                )}
                {pet.gender && (
                  <div>
                    <span className="font-semibold">Gênero:</span> {pet.gender}
                  </div>
                )}
                {pet.size && (
                  <div>
                    <span className="font-semibold">Porte:</span> {pet.size}
                  </div>
                )}
                {pet.description && (
                  <div>
                    <span className="font-semibold">Descrição:</span>
                    <p className="mt-2 text-gray-600">{pet.description}</p>
                  </div>
                )}
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                  {error}
                </div>
              )}

              {success && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4">
                  {success}
                </div>
              )}

              {!pet.adopted && (
                <div className="space-y-2">
                  {isOwner ? (
                    <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded-lg">
                      Este é seu pet. Você pode editá-lo na página "Meus Pets".
                    </div>
                  ) : (
                    <button
                      onClick={handleAdopt}
                      disabled={adopting}
                      className="w-full btn-primary py-3 text-lg disabled:opacity-50"
                    >
                      {adopting ? 'Processando...' : 'Adotar Pet'}
                    </button>
                  )}
                </div>
              )}

              {pet.adopted && pet.adoptedBy === user?.id && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
                  Você adotou este pet! 🎉
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
