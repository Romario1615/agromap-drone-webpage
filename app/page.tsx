import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section - Dark with Animated Gradient */}
      <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white py-24 overflow-hidden">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)] animate-[pulse_8s_ease-in-out_infinite]"></div>

        {/* Animated Glowing Orbs */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-emerald-500/30 via-emerald-400/20 to-transparent rounded-full blur-3xl animate-[pulse_4s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-tr from-blue-500/20 via-cyan-400/10 to-transparent rounded-full blur-3xl animate-[pulse_6s_ease-in-out_infinite_0.5s]"></div>
        <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-emerald-500/10 to-green-500/10 rounded-full blur-3xl animate-[spin_20s_linear_infinite]"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-2 mb-6">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                <span className="text-emerald-400 text-sm font-medium">Tecnología de Precisión</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                Agricultura
                <span className="block bg-gradient-to-r from-emerald-400 to-green-500 bg-clip-text text-transparent">
                  Inteligente
                </span>
              </h1>

              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Mapeo aéreo de precisión, agricultura y ganadería inteligente con tecnología drone.
                Optimiza tus cultivos, ganado y proyectos con datos geoespaciales exactos.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/servicios"
                  className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl font-semibold hover:from-emerald-600 hover:to-emerald-700 transition-all shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-105"
                >
                  Explorar Servicios
                </Link>
                <Link
                  href="/contacto"
                  className="px-8 py-4 bg-slate-800/50 backdrop-blur text-white rounded-xl font-semibold hover:bg-slate-700/50 transition-all border border-slate-700"
                >
                  Solicitar Demo
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-slate-700/50">
                <div>
                  <div className="text-3xl font-bold text-emerald-400">98%</div>
                  <div className="text-sm text-gray-400 mt-1">Precisión</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-emerald-400">200+</div>
                  <div className="text-sm text-gray-400 mt-1">Proyectos</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-emerald-400">15K</div>
                  <div className="text-sm text-gray-400 mt-1">Hectáreas</div>
                </div>
              </div>
            </div>

            {/* Drone Illustration/Icon */}
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-transparent rounded-3xl blur-2xl"></div>
                <svg className="w-full h-auto text-emerald-400/20" viewBox="0 0 400 400" fill="currentColor">
                  <rect x="150" y="180" width="100" height="40" rx="5" className="text-emerald-500" fill="currentColor" />
                  <circle cx="120" cy="140" r="35" />
                  <circle cx="280" cy="140" r="35" />
                  <circle cx="120" cy="260" r="35" />
                  <circle cx="280" cy="260" r="35" />
                  <line x1="150" y1="200" x2="120" y2="140" stroke="currentColor" strokeWidth="3" className="text-emerald-500" />
                  <line x1="250" y1="200" x2="280" y2="140" stroke="currentColor" strokeWidth="3" className="text-emerald-500" />
                  <line x1="150" y1="200" x2="120" y2="260" stroke="currentColor" strokeWidth="3" className="text-emerald-500" />
                  <line x1="250" y1="200" x2="280" y2="260" stroke="currentColor" strokeWidth="3" className="text-emerald-500" />
                  {/* Propellers */}
                  <circle cx="120" cy="140" r="25" className="text-emerald-400 opacity-30" fill="currentColor" />
                  <circle cx="280" cy="140" r="25" className="text-emerald-400 opacity-30" fill="currentColor" />
                  <circle cx="120" cy="260" r="25" className="text-emerald-400 opacity-30" fill="currentColor" />
                  <circle cx="280" cy="260" r="25" className="text-emerald-400 opacity-30" fill="currentColor" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview - Clean & Minimal */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Soluciones</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3 mb-4">
              Servicios Especializados
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tecnología de punta para agricultura de precisión y levantamiento topográfico
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="group relative bg-gradient-to-br from-white via-emerald-50/30 to-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-emerald-300 hover:-translate-y-2 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-emerald-500/0 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 via-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-emerald-500/30">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors">Mapeo Aéreo</h3>
                <p className="text-gray-600 leading-relaxed">
                  Ortomosaicos de alta resolución y modelos 3D para planimetría y análisis topográfico detallado.
                </p>
              </div>
            </div>

            {/* Service 2 */}
            <div className="group relative bg-gradient-to-br from-white via-green-50/30 to-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-green-300 hover:-translate-y-2 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 via-green-500/0 to-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 via-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-green-500/30">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-green-600 transition-colors">Agricultura de Precisión</h3>
                <p className="text-gray-600 leading-relaxed">
                  Análisis multiespectrales NDVI para monitoreo de cultivos y optimización de recursos.
                </p>
              </div>
            </div>

            {/* Service 3 - Ganadería */}
            <div className="group relative bg-gradient-to-br from-white via-amber-50/30 to-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-amber-300 hover:-translate-y-2 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/0 via-amber-500/0 to-amber-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 text-3xl shadow-lg shadow-amber-500/30">
                  🐄
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-amber-600 transition-colors">Gestión Ganadera</h3>
                <p className="text-gray-600 leading-relaxed">
                  Asesoría integral, software de gestión y aforo de pasturas para optimización del negocio ganadero.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/servicios"
              className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-semibold group"
            >
              Ver todos los servicios
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Tech Features - Dark Section */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">Tecnología</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-6">
                Precisión Milimétrica con Drones RTK
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Utilizamos drones equipados con sistemas RTK/PPK para garantizar la máxima precisión en cada vuelo.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 bg-emerald-500/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Precisión Sub-centimétrica</h4>
                    <p className="text-gray-400">Levantamientos topográficos con error menor a 3cm</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 bg-emerald-500/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Procesamiento Avanzado</h4>
                    <p className="text-gray-400">Software profesional de fotogrametría y GIS</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 bg-emerald-500/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Entrega Rápida</h4>
                    <p className="text-gray-400">Resultados procesados en 24-48 horas</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature Icons Grid */}
            <div className="grid grid-cols-2 gap-6">
              <div className="group bg-gradient-to-br from-slate-800/80 via-slate-800/50 to-slate-900/80 backdrop-blur p-6 rounded-2xl border border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-500/10">
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">🛰️</div>
                <h4 className="font-semibold mb-2 group-hover:text-emerald-400 transition-colors">GPS RTK</h4>
                <p className="text-sm text-gray-400">Corrección en tiempo real</p>
              </div>
              <div className="group bg-gradient-to-br from-slate-800/80 via-slate-800/50 to-slate-900/80 backdrop-blur p-6 rounded-2xl border border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-500/10">
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">📷</div>
                <h4 className="font-semibold mb-2 group-hover:text-emerald-400 transition-colors">Cámaras 4K</h4>
                <p className="text-sm text-gray-400">Resolución ultra HD</p>
              </div>
              <div className="group bg-gradient-to-br from-slate-800/80 via-slate-800/50 to-slate-900/80 backdrop-blur p-6 rounded-2xl border border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-500/10">
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">🌡️</div>
                <h4 className="font-semibold mb-2 group-hover:text-emerald-400 transition-colors">Multiespectral</h4>
                <p className="text-sm text-gray-400">5 bandas espectrales</p>
              </div>
              <div className="group bg-gradient-to-br from-slate-800/80 via-slate-800/50 to-slate-900/80 backdrop-blur p-6 rounded-2xl border border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-500/10">
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">☁️</div>
                <h4 className="font-semibold mb-2 group-hover:text-emerald-400 transition-colors">Cloud Processing</h4>
                <p className="text-sm text-gray-400">Procesamiento en la nube</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Gradient */}
      <section className="relative py-24 bg-gradient-to-br from-emerald-500 via-emerald-600 to-green-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            ¿Listo para Optimizar tus Proyectos?
          </h2>
          <p className="text-xl mb-10 text-emerald-50">
            Obtén datos geoespaciales precisos y toma decisiones informadas para tu próximo proyecto
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/contacto"
              className="px-8 py-4 bg-white text-emerald-600 rounded-xl font-semibold hover:bg-gray-100 transition-all shadow-xl hover:scale-105"
            >
              Solicitar Cotización
            </Link>
            <Link
              href="/proyectos"
              className="px-8 py-4 bg-emerald-700/50 backdrop-blur text-white rounded-xl font-semibold hover:bg-emerald-700 transition-all border border-white/20"
            >
              Ver Proyectos
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
