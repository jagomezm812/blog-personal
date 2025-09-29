import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="container mx-auto px-4 py-8">
        <nav className="flex justify-between items-center">
          <div className="text-2xl font-bold text-gray-800 dark:text-white">
            Blog de Jorge Gómez
          </div>
          <div className="space-x-6">
            <Link href="/" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
              Inicio
            </Link>
            <Link href="/blog" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
              Blog
            </Link>
            <Link href="/about" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
              Acerca de
            </Link>
            <Link href="/contact" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
              Contacto
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Bienvenido a mi{" "}
            <span className="text-blue-600 dark:text-blue-400">Blog Personal</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
            Compartiendo ideas, experiencias y conocimientos sobre desarrollo web, 
            tecnología y más. Un espacio donde la curiosidad y el aprendizaje se encuentran.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/blog"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              Explorar Artículos
            </Link>
            <Link 
              href="/about"
              className="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              Conoce más sobre mí
            </Link>
          </div>
        </div>

        {/* Featured Posts Section */}
        <section className="mt-20">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Artículos Destacados
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Placeholder for featured posts */}
            <article className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-200">
              <div className="h-48 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg mb-4"></div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Primeros Pasos con Next.js
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Una guía completa para comenzar con Next.js y TypeScript...
              </p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {new Date().toLocaleDateString('es-ES')}
                </span>
                <Link 
                  href="/blog/primeros-pasos-nextjs"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Leer más →
                </Link>
              </div>
            </article>

            <article className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-200">
              <div className="h-48 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg mb-4"></div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                TypeScript en Proyectos React
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Cómo aprovechar al máximo TypeScript en tus aplicaciones React...
              </p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {new Date().toLocaleDateString('es-ES')}
                </span>
                <Link 
                  href="/blog/typescript-react"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Leer más →
                </Link>
              </div>
            </article>

            <article className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-200">
              <div className="h-48 bg-gradient-to-r from-purple-400 to-pink-500 rounded-lg mb-4"></div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Tailwind CSS: Diseño Eficiente
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Consejos y mejores prácticas para diseñar con Tailwind CSS...
              </p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {new Date().toLocaleDateString('es-ES')}
                </span>
                <Link 
                  href="/blog/tailwind-css"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Leer más →
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="mt-20 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Mantente Actualizado
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Suscríbete para recibir las últimas publicaciones directamente en tu correo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Tu correo electrónico"
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-200">
              Suscribirse
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12 mt-20">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-6">
            <h3 className="text-xl font-bold mb-2">Blog de Jorge Gómez</h3>
            <p className="text-gray-400">
              Compartiendo conocimiento y experiencias en desarrollo web
            </p>
          </div>
          <div className="flex justify-center space-x-6 mb-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Twitter
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              LinkedIn
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              GitHub
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Email
            </a>
          </div>
          <div className="border-t border-gray-800 pt-6 text-gray-400 text-sm">
            <p>&copy; {new Date().getFullYear()} Jorge Gómez. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
