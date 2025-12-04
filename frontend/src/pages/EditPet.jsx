import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function EditPet() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    species: '',
    breed: '',
    age: '',
    gender: '',
    size: '',
    description: '',
    image: ''
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchPet()
  }, [id])

  const fetchPet = async () => {
    try {
      const response = await axios.get(`/api/pets/${id}`)
      setFormData({
        name: response.data.name || '',
        species: response.data.species || '',
        breed: response.data.breed || '',
        age: response.data.age || '',
        gender: response.data.gender || '',
        size: response.data.size || '',
        description: response.data.description || '',
        image: response.data.image || ''
      })
    } catch (error) {
      setError('Erro ao carregar pet')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSaving(true)

    try {
      await axios.put(`/api/pets/${id}`, formData)
      navigate('/my-pets')
    } catch (error) {
      setError(error.response?.data?.error || 'Erro ao atualizar pet')
    } finally {
      setSaving(false)
    }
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
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Editar Pet</h1>

        <form onSubmit={handleSubmit} className="card p-8 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Nome do Pet <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="input-field"
              value={formData.name}
              onChange={handleChange}
              placeholder="Ex: Max"
            />
          </div>

          <div>
            <label htmlFor="species" className="block text-sm font-medium text-gray-700 mb-2">
              Espécie <span className="text-red-500">*</span>
            </label>
            <select
              id="species"
              name="species"
              required
              className="input-field"
              value={formData.species}
              onChange={handleChange}
            >
              <option value="">Selecione...</option>
              <option value="cachorro">Cachorro</option>
              <option value="gato">Gato</option>
              <option value="passaro">Pássaro</option>
              <option value="coelho">Coelho</option>
              <option value="outro">Outro</option>
            </select>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="breed" className="block text-sm font-medium text-gray-700 mb-2">
                Raça
              </label>
              <input
                type="text"
                id="breed"
                name="breed"
                className="input-field"
                value={formData.breed}
                onChange={handleChange}
                placeholder="Ex: Golden Retriever"
              />
            </div>

            <div>
              <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-2">
                Idade
              </label>
              <input
                type="text"
                id="age"
                name="age"
                className="input-field"
                value={formData.age}
                onChange={handleChange}
                placeholder="Ex: 2 anos"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-2">
                Gênero
              </label>
              <select
                id="gender"
                name="gender"
                className="input-field"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="">Selecione...</option>
                <option value="macho">Macho</option>
                <option value="femea">Fêmea</option>
              </select>
            </div>

            <div>
              <label htmlFor="size" className="block text-sm font-medium text-gray-700 mb-2">
                Porte
              </label>
              <select
                id="size"
                name="size"
                className="input-field"
                value={formData.size}
                onChange={handleChange}
              >
                <option value="">Selecione...</option>
                <option value="pequeno">Pequeno</option>
                <option value="medio">Médio</option>
                <option value="grande">Grande</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Descrição
            </label>
            <textarea
              id="description"
              name="description"
              rows="4"
              className="input-field"
              value={formData.description}
              onChange={handleChange}
              placeholder="Conte um pouco sobre o pet..."
            />
          </div>

          <div>
            <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-2">
              URL da Imagem
            </label>
            <input
              type="url"
              id="image"
              name="image"
              className="input-field"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://exemplo.com/imagem.jpg"
            />
            <p className="text-sm text-gray-500 mt-1">
              Cole aqui o link de uma imagem do pet
            </p>
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 btn-primary py-3 disabled:opacity-50"
            >
              {saving ? 'Salvando...' : 'Salvar Alterações'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/my-pets')}
              className="btn-secondary py-3 px-6"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
