export default function QuienesSomos() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-2 mb-6">
              <span className="text-emerald-400 text-sm font-medium">Sobre Nosotros</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Quiénes Somos
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Innovación en tecnología drone para transformar la agricultura y la topografía
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Nuestra Historia</span>
              <h2 className="text-4xl font-bold text-slate-900 mt-3 mb-6">
                Pioneros en Soluciones Aéreas
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  AgroMap nace de la visión de revolucionar la agricultura y el levantamiento topográfico
                  mediante tecnología drone de última generación. Combinamos expertise en agronomía,
                  ingeniería y ciencia de datos.
                </p>
                <p>
                  Desde nuestros inicios, hemos mapeado más de 15,000 hectáreas y ayudado a cientos de
                  productores agrícolas y empresas de construcción a optimizar sus operaciones mediante
                  datos geoespaciales precisos.
                </p>
                <p>
                  Nuestro compromiso es democratizar el acceso a tecnología de precisión, ofreciendo
                  soluciones profesionales a precios accesibles sin comprometer la calidad.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-emerald-50 to-green-50 p-8 rounded-2xl border border-emerald-100">
                <div className="text-4xl font-bold text-emerald-600 mb-2">200+</div>
                <div className="text-gray-700 font-medium">Proyectos Completados</div>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl border border-blue-100">
                <div className="text-4xl font-bold text-blue-600 mb-2">15K</div>
                <div className="text-gray-700 font-medium">Hectáreas Mapeadas</div>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl border border-purple-100">
                <div className="text-4xl font-bold text-purple-600 mb-2">98%</div>
                <div className="text-gray-700 font-medium">Precisión</div>
              </div>
              <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-2xl border border-orange-100">
                <div className="text-4xl font-bold text-orange-600 mb-2">24h</div>
                <div className="text-gray-700 font-medium">Entrega de Resultados</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision - Dark Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-slate-800/50 backdrop-blur p-10 rounded-3xl border border-slate-700/50">
              <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-3xl font-bold mb-4">Nuestra Misión</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                Empoderar a agricultores, ingenieros y empresas con datos geoespaciales precisos
                y accesibles, impulsando la toma de decisiones basada en información real para
                maximizar productividad y sostenibilidad.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur p-10 rounded-3xl border border-slate-700/50">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-3xl font-bold mb-4">Nuestra Visión</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                Ser líderes en tecnología drone para agricultura de precisión y topografía en
                Latinoamérica, reconocidos por nuestra innovación, precisión y compromiso con
                el desarrollo sostenible del sector.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Principios</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3 mb-4">
              Nuestros Valores
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Los pilares que guían cada decisión y proyecto que emprendemos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Precisión</h3>
              <p className="text-gray-600">
                Exactitud milimétrica en cada medición, porque los detalles importan.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Innovación</h3>
              <p className="text-gray-600">
                Tecnología de vanguardia aplicada a soluciones prácticas y efectivas.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Compromiso</h3>
              <p className="text-gray-600">
                Dedicación total al éxito de cada cliente y proyecto que asumimos.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Sostenibilidad</h3>
              <p className="text-gray-600">
                Promovemos prácticas que cuidan el medio ambiente y optimizan recursos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team/Tech Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Equipo</span>
            <h2 className="text-4xl font-bold text-slate-900 mt-3 mb-4">
              Expertos Multidisciplinarios
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Profesionales especializados en agronomía, topografía, fotogrametría y análisis de datos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl text-white">🌾</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Ingenieros Agrónomos</h3>
              <p className="text-gray-600">
                Especialistas en cultivos y salud vegetal para análisis NDVI precisos
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl text-white">📐</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Topógrafos Certificados</h3>
              <p className="text-gray-600">
                Expertos en levantamientos y procesamiento de datos geoespaciales
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl text-white">📊</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Analistas de Datos</h3>
              <p className="text-gray-600">
                Científicos de datos para insights accionables y reportes detallados
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
