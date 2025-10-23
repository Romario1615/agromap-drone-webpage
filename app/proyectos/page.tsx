export default function Proyectos() {
  const proyectos = [
    {
      titulo: 'Mapeo de 500 Ha de Cultivo de Soja',
      cliente: 'Agroindustrial del Sur',
      descripcion: 'Análisis NDVI multitemporal para monitoreo de salud vegetal y optimización de riego en cultivo de soja.',
      categoria: 'Agricultura de Precisión',
      resultados: ['Aumento del 15% en rendimiento', 'Ahorro del 30% en agua', 'Detección temprana de plagas'],
      hectareas: '500',
      fecha: '2024',
      color: 'from-green-400 to-green-600',
    },
    {
      titulo: 'Levantamiento Topográfico Autopista',
      cliente: 'Constructora Vial SA',
      descripcion: 'Mapeo de 12 km de autopista para planimetría, altimetría y cálculo de volumetrías de tierra.',
      categoria: 'Topografía y Obra Civil',
      resultados: ['Precisión < 2cm', 'Entrega en 48h', 'MDT y curvas cada 0.5m'],
      hectareas: '120',
      fecha: '2024',
      color: 'from-blue-400 to-blue-600',
    },
    {
      titulo: 'Inspección Solar Farm 50 MW',
      cliente: 'Energía Renovable',
      descripcion: 'Inspección termográfica de 180,000 paneles solares para detección de hot spots y celdas defectuosas.',
      categoria: 'Inspección Industrial',
      resultados: ['320 paneles defectuosos detectados', '2% mejora en eficiencia', 'Inspección sin interrupciones'],
      hectareas: '85',
      fecha: '2024',
      color: 'from-orange-400 to-orange-600',
    },
    {
      titulo: 'Catastro Rural 2,000 Ha',
      cliente: 'Municipalidad Regional',
      descripcion: 'Actualización catastral de propiedades rurales para regularización y planificación territorial.',
      categoria: 'Catastro y Planimetría',
      resultados: ['850 predios actualizados', 'Ortofoto 5cm/px', 'Entrega formato SHP + CAD'],
      hectareas: '2000',
      fecha: '2023',
      color: 'from-purple-400 to-purple-600',
    },
    {
      titulo: 'Monitoreo Ambiental Reserva',
      cliente: 'ONG Conservación',
      descripcion: 'Seguimiento de deforestación y salud de bosque nativo mediante análisis multitemporal.',
      categoria: 'Monitoreo Ambiental',
      resultados: ['3.2 ha deforestadas detectadas', 'Índice de vegetación NDVI', 'Reporte trimestral'],
      hectareas: '1500',
      fecha: '2023',
      color: 'from-emerald-400 to-emerald-600',
    },
    {
      titulo: 'Cubicación Cantera',
      cliente: 'Minera del Norte',
      descripcion: 'Cálculo mensual de volúmenes de material extraído y stockpiles en cantera de áridos.',
      categoria: 'Minería',
      resultados: ['Precisión ±0.5%', 'Reporte mensual automatizado', '12 vuelos ejecutados'],
      hectareas: '45',
      fecha: '2023',
      color: 'from-amber-400 to-amber-600',
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 animate-[pulse_8s_ease-in-out_infinite]"></div>
        <div className="absolute top-10 right-10 w-96 h-96 bg-gradient-to-br from-emerald-500/20 to-transparent rounded-full blur-3xl animate-[pulse_5s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-gradient-to-tr from-green-500/10 to-transparent rounded-full blur-3xl animate-[pulse_7s_ease-in-out_infinite_1s]"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-2 mb-6">
              <span className="text-emerald-400 text-sm font-medium">Casos de Éxito</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Nuestros Proyectos
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Resultados reales en agricultura, topografía e inspección industrial
            </p>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 bg-gradient-to-r from-emerald-600 via-emerald-500 to-green-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div className="group">
              <div className="text-4xl md:text-5xl font-bold mb-2 group-hover:scale-110 transition-transform">200+</div>
              <div className="text-emerald-100 text-sm uppercase tracking-wider">Proyectos</div>
            </div>
            <div className="group">
              <div className="text-4xl md:text-5xl font-bold mb-2 group-hover:scale-110 transition-transform">15,000</div>
              <div className="text-emerald-100 text-sm uppercase tracking-wider">Hectáreas</div>
            </div>
            <div className="group">
              <div className="text-4xl md:text-5xl font-bold mb-2 group-hover:scale-110 transition-transform">98%</div>
              <div className="text-emerald-100 text-sm uppercase tracking-wider">Satisfacción</div>
            </div>
            <div className="group">
              <div className="text-4xl md:text-5xl font-bold mb-2 group-hover:scale-110 transition-transform">24h</div>
              <div className="text-emerald-100 text-sm uppercase tracking-wider">Entrega</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {proyectos.map((proyecto, index) => (
              <div
                key={index}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-emerald-200 hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Header with gradient */}
                <div className={`h-1.5 bg-gradient-to-r ${proyecto.color}`}></div>

                {/* Image Placeholder */}
                <div className={`relative bg-gradient-to-br ${proyecto.color} h-48 flex items-center justify-center overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-colors duration-500"></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  <div className="relative z-10 text-white text-center p-6">
                    <div className="text-5xl mb-2 group-hover:scale-110 transition-transform duration-300">
                      {proyecto.categoria === 'Agricultura de Precisión' && '🌾'}
                      {proyecto.categoria === 'Topografía y Obra Civil' && '🗺️'}
                      {proyecto.categoria === 'Inspección Industrial' && '🔍'}
                      {proyecto.categoria === 'Catastro y Planimetría' && '📐'}
                      {proyecto.categoria === 'Monitoreo Ambiental' && '🌲'}
                      {proyecto.categoria === 'Minería' && '⛏️'}
                    </div>
                    <div className="text-sm font-semibold uppercase tracking-wider opacity-90">
                      {proyecto.categoria}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">
                        {proyecto.titulo}
                      </h3>
                      <p className="text-sm text-emerald-600 font-semibold">
                        {proyecto.cliente}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-slate-900">{proyecto.hectareas}</div>
                      <div className="text-xs text-gray-500 uppercase">Hectáreas</div>
                    </div>
                  </div>

                  <p className="text-gray-600 leading-relaxed mb-6">
                    {proyecto.descripcion}
                  </p>

                  {/* Results */}
                  <div className="space-y-2">
                    <div className="text-sm font-semibold text-slate-900 mb-3">Resultados:</div>
                    {proyecto.resultados.map((resultado, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <svg className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-sm text-gray-700">{resultado}</span>
                      </div>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="mt-6 pt-6 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-sm text-gray-500">Año: {proyecto.fecha}</span>
                    <button className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                      Ver detalles
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials - Dark Section */}
      <section className="relative py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">Testimonios</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
              Lo Que Dicen Nuestros Clientes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            <div className="group bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur p-8 rounded-2xl border border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-500/10">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-300 mb-4">
                &quot;La precisión del mapeo nos permitió optimizar el riego y aumentar el rendimiento en un 15%. Excelente trabajo.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform">
                  JG
                </div>
                <div>
                  <div className="font-semibold group-hover:text-emerald-400 transition-colors">Juan García</div>
                  <div className="text-sm text-gray-400">Agroindustrial del Sur</div>
                </div>
              </div>
            </div>

            <div className="group bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur p-8 rounded-2xl border border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-500/10">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-300 mb-4">
                &quot;Rapidez y profesionalismo. Entregaron el levantamiento topográfico en 48 horas con precisión milimétrica.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform">
                  MR
                </div>
                <div>
                  <div className="font-semibold group-hover:text-emerald-400 transition-colors">María Rodríguez</div>
                  <div className="text-sm text-gray-400">Constructora Vial SA</div>
                </div>
              </div>
            </div>

            <div className="group bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur p-8 rounded-2xl border border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-500/10">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-300 mb-4">
                &quot;Detectaron 320 paneles defectuosos que pasamos por alto. El ROI fue inmediato. Altamente recomendados.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform">
                  PC
                </div>
                <div>
                  <div className="font-semibold group-hover:text-emerald-400 transition-colors">Pedro Castro</div>
                  <div className="text-sm text-gray-400">Energía Renovable</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-br from-emerald-500 via-emerald-600 to-green-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            ¿Tu Proyecto Será el Próximo?
          </h2>
          <p className="text-xl mb-10 text-emerald-50">
            Únete a más de 200 empresas que confían en nuestra tecnología
          </p>
          <a
            href="/contacto"
            className="inline-block px-8 py-4 bg-white text-emerald-600 rounded-xl font-semibold hover:bg-gray-100 transition-all shadow-xl hover:scale-105"
          >
            Solicitar Cotización
          </a>
        </div>
      </section>
    </div>
  );
}
