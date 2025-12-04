import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import axios from 'axios'

export default function Profile() {
  const { user, fetchUser } = useAuth()
  const [formData, setFormData] = useState({
    name: '',
    phone: ''
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const [adoptions, setAdoptions] = useState([])

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        phone: user.phone || ''
      })
      fetchAdoptions()
    }
  }, [user])

  const fetchAdoptions = async () => {
    try {
      const response = await axios.get('/api/users/me/adoptions')
      setAdoptions(response.data)
    } catch (error) {
      console.error('Erro ao buscar adoções:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      await axios.put('/api/users/me', formData)
      setSuccess('Perfil atualizado com sucesso!')
      fetchUser()
    } catch (error) {
      setError(error.response?.data?.error || 'Erro ao atualizar perfil')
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

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Meu Perfil</h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Formulário de Edição */}
          <div className="card p-8">
            <h2 className="text-2xl font-bold mb-6">Editar Perfil</h2>

            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4">
                {success}
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="input-field bg-gray-100"
                  value={user?.email || ''}
                  disabled
                />
                <p className="text-sm text-gray-500 mt-1">Email não pode ser alterado</p>
              </div>

              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Nome
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="input-field"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Telefone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="input-field"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary py-3 disabled:opacity-50"
              >
                {loading ? 'Salvando...' : 'Salvar Alterações'}
              </button>
            </form>
          </div>

          {/* Pets Adotados */}
          <div className="card p-8">
            <h2 className="text-2xl font-bold mb-6">Pets Adotados</h2>

            {adoptions.length === 0 ? (
              <p className="text-gray-600">Você ainda não adotou nenhum pet</p>
            ) : (
              <div className="space-y-4">
                {adoptions.map((pet) => (
                  <div key={pet.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="text-4xl">
                      {getSpeciesEmoji(pet.species)}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{pet.name}</h3>
                      <p className="text-sm text-gray-600">{pet.species}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
