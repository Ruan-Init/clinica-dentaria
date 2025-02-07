import Head from 'next/head';

export default function Home() {
  return (
    <div className="font-sans">
      <Head>
        <title>Clínica Dentária Sorriso Perfeito</title>
        <meta name="description" content="Clínica dentária especializada em diversos tratamentos odontológicos." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <header className="bg-white shadow-md">
        <div className="container mx-auto flex justify-between items-center py-4 px-6">
          <div className="text-2xl font-bold text-blue-600">
            <img src="/logo.png" alt="Logo da Clínica" className="h-12" />
          </div>
          <nav className="space-x-6">
            <a href="#" className="text-gray-700 hover:text-blue-600">Início</a>
            <a href="#services" className="text-gray-700 hover:text-blue-600">Serviços</a>
            <a href="#about" className="text-gray-700 hover:text-blue-600">Sobre Nós</a>
            <a href="#contact" className="text-gray-700 hover:text-blue-600">Contato</a>
          </nav>
        </div>
      </header>

      <section
        className="bg-cover bg-center h-[700px] flex items-end justify-center pb-10"
        style={{ backgroundImage: "url('/banner.jpg')" }}
      >
        <div className="text-center text-white bg-black bg-opacity-50 p-4 rounded-lg mb-4">
          <h1 className="text-4xl font-bold mb-3">Seu Sorriso, Nossa Prioridade</h1>
          <p className="text-lg mb-6">Tratamentos odontológicos de qualidade para transformar o seu sorriso.</p>
          <a
            href="#contact"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg text-lg font-semibold hover:bg-blue-700 transition duration-300"
          >
            Agende sua consulta
          </a>
        </div>
      </section>

      <section id="services" className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-8">Nossos Serviços</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {['Limpeza', 'Clareamento', 'Ortodontia', 'Implantes'].map((servico, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
                <h3 className="text-xl font-semibold mb-2">{servico}</h3>
                <p className="text-gray-600">Serviço odontológico de alta qualidade.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-8">Sobre Nós</h2>
          <p className="text-gray-700 text-center max-w-2xl mx-auto">
            A Clínica Dentária Sorriso Perfeito está no mercado há mais de 10 anos, oferecendo tratamentos odontológicos de alta qualidade.
          </p>
        </div>
      </section>

      <section id="contact" className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-8">Contato</h2>
          <form className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
            <input
              type="text"
              placeholder="Seu nome"
              className="w-full p-3 mb-4 border border-gray-300 rounded-lg"
              required
            />
            <input
              type="email"
              placeholder="Seu e-mail"
              className="w-full p-3 mb-4 border border-gray-300 rounded-lg"
              required
            />
            <input
              type="tel"
              placeholder="Seu telefone"
              className="w-full p-3 mb-4 border border-gray-300 rounded-lg"
              required
            />
            <textarea
              placeholder="Sua mensagem"
              className="w-full p-3 mb-4 border border-gray-300 rounded-lg"
              rows={4}
              required
            ></textarea>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition duration-300"
            >
              Enviar
            </button>
          </form>
        </div>
      </section>

      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Endereço</h3>
            <p>Rua Exemplo, 123</p>
            <p>São Paulo, SP</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Contato</h3>
            <p>Telefone: (11) 1234-5678</p>
            <p>Email: contato@sorrisoperfeito.com</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Redes Sociais</h3>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-blue-400">Facebook</a>
              <a href="#" className="hover:text-blue-400">Instagram</a>
              <a href="#" className="hover:text-blue-400">Twitter</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}