import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Home() {
  const { user } = useAuth()

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Encontre seu <span className="text-primary-600">melhor amigo</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Conectamos animais que precisam de um lar com pessoas que têm muito amor para dar
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/pets" className="btn-primary text-lg px-8 py-3">
              Ver Pets Disponíveis
            </Link>
            {!user && (
              <Link to="/register" className="btn-secondary text-lg px-8 py-3">
                Criar Conta
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Por que adotar?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-5xl mb-4">❤️</div>
              <h3 className="text-xl font-semibold mb-2">Salve uma Vida</h3>
              <p className="text-gray-600">
                Dê uma segunda chance a um animal que precisa de amor e cuidado
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-5xl mb-4">🏠</div>
              <h3 className="text-xl font-semibold mb-2">Encontre um Lar</h3>
              <p className="text-gray-600">
                Conecte-se com animais que estão procurando um lar permanente
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-xl font-semibold mb-2">Comunidade</h3>
              <p className="text-gray-600">
                Faça parte de uma comunidade que se importa com o bem-estar animal
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Pronto para fazer a diferença?</h2>
          <p className="text-xl mb-8 opacity-90">
            Cadastre-se agora e comece a ajudar animais a encontrarem um lar
          </p>
          {!user && (
            <Link to="/register" className="bg-white text-primary-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors inline-block">
              Começar Agora
            </Link>
          )}
        </div>
      </section>
    </div>
  )
}
