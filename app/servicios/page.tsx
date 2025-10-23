export default function Servicios() {
  const servicios = [
    {
      titulo: 'Mapeo Topográfico con Drones',
      descripcion: 'Levantamientos aerofotogramétricos de alta precisión para generar ortomosaicos, modelos digitales de terreno (MDT) y curvas de nivel. Ideal para proyectos de ingeniería civil, minería y construcción.',
      caracteristicas: ['Precisión RTK/PPK < 3cm', 'Modelos 3D y MDT', 'Curvas de nivel', 'Cálculo de volumetrías'],
      icono: '🗺️',
      color: 'from-emerald-400 to-emerald-600',
    },
    {
      titulo: 'Agricultura de Precisión',
      descripcion: 'Análisis multiespectral NDVI para monitoreo de cultivos, detección de estrés hídrico, plagas y enfermedades. Mapas de prescripción para aplicación variable de fertilizantes y agroquímicos.',
      caracteristicas: ['Cámaras multiespectrales', 'Índices NDVI, NDRE, GNDVI', 'Conteo de plantas', 'Mapas de prescripción'],
      icono: '🌾',
      color: 'from-green-400 to-green-600',
    },
    {
      titulo: 'Asesoría Ganadera Integral',
      descripcion: 'Consultoría especializada en ganadería de precisión con análisis de datos productivos, reproductivos y sanitarios. Implementación de sistemas de gestión para optimización de recursos y rentabilidad del hato.',
      caracteristicas: ['Análisis de KPIs ganaderos', 'Planes nutricionales personalizados', 'Mejoramiento genético', 'Asesoría en bioseguridad'],
      icono: '🐄',
      color: 'from-amber-400 to-amber-600',
    },
    {
      titulo: 'Software Ganadero y Gestión de Datos',
      descripcion: 'Desarrollo e implementación de software personalizado para el control integral del negocio ganadero: inventario de animales, reproducción, sanidad, alimentación y trazabilidad completa.',
      caracteristicas: ['Sistema de trazabilidad animal', 'Control reproductivo', 'Registro sanitario', 'Dashboard de indicadores'],
      icono: '💻',
      color: 'from-indigo-400 to-indigo-600',
    },
    {
      titulo: 'Aforo de Pasturas con Drones',
      descripcion: 'Medición precisa de disponibilidad forrajera mediante análisis multiespectral y modelos predictivos. Optimiza el manejo rotacional de potreros y planificación de pastoreo.',
      caracteristicas: ['Biomasa disponible (kg MS/ha)', 'Mapas de variabilidad', 'Capacidad de carga animal', 'Planificación de rotación'],
      icono: '🌱',
      color: 'from-lime-400 to-lime-600',
    },
    {
      titulo: 'Gestión Integral de Potreros',
      descripcion: 'Soluciones tecnológicas para manejo eficiente de praderas: división de potreros, control de malezas, fertilización dirigida, análisis de suelo y planificación de resiembras.',
      caracteristicas: ['División óptima de potreros', 'Mapeo de malezas', 'Análisis de suelo', 'Plan de fertilización'],
      icono: '🚜',
      color: 'from-green-500 to-green-700',
    },
    {
      titulo: 'Inspección de Infraestructura',
      descripcion: 'Inspecciones visuales y térmicas de paneles solares, líneas eléctricas, torres de telecomunicaciones y estructuras de difícil acceso sin poner en riesgo al personal.',
      caracteristicas: ['Cámaras térmicas', 'Alta resolución 4K', 'Detección de anomalías', 'Reportes detallados'],
      icono: '🏗️',
      color: 'from-blue-400 to-blue-600',
    },
    {
      titulo: 'Catastro y Planimetría',
      descripcion: 'Levantamientos catastrales, medición de linderos, cálculo de áreas y perímetros para regularización de propiedades, proyectos inmobiliarios y planificación urbana.',
      caracteristicas: ['Ortofoto georeferenciada', 'Medición de áreas', 'Delimitación de linderos', 'Entrega formato CAD/SHP'],
      icono: '📐',
      color: 'from-purple-400 to-purple-600',
    },
    {
      titulo: 'Monitoreo Ambiental',
      descripcion: 'Seguimiento de masas forestales, estudios de impacto ambiental, control de erosión, monitoreo de cuerpos de agua y detección de cambios en el uso de suelo.',
      caracteristicas: ['Análisis temporal', 'Detección de deforestación', 'Calidad de agua', 'Biodiversidad'],
      icono: '🌲',
      color: 'from-teal-400 to-teal-600',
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
              <span className="text-emerald-400 text-sm font-medium">Soluciones Profesionales</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Nuestros Servicios
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Tecnología drone de precisión para agricultura, topografía y más
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicios.map((servicio, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-emerald-200 hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`h-2 bg-gradient-to-r ${servicio.color}`}></div>
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-emerald-50/0 group-hover:to-emerald-50/50 transition-all duration-500 pointer-events-none"></div>
                <div className="p-8 relative z-10">
                  {/* Icon */}
                  <div className={`w-16 h-16 bg-gradient-to-br ${servicio.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}
                    style={{ boxShadow: `0 10px 30px -10px currentColor` }}
                  >
                    <span className="text-3xl">{servicio.icono}</span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-emerald-600 transition-colors duration-300">
                    {servicio.titulo}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {servicio.descripcion}
                  </p>

                  {/* Features */}
                  <div className="space-y-2">
                    <div className="text-sm font-semibold text-slate-900 mb-3">Características:</div>
                    {servicio.caracteristicas.map((caracteristica, idx) => (
                      <div key={idx} className="flex items-start gap-2 group/item">
                        <svg className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5 group-hover/item:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-sm text-gray-600">{caracteristica}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section - Dark */}
      <section className="relative py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">Metodología</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
              Nuestro Proceso de Trabajo
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Un flujo optimizado para garantizar resultados de máxima calidad
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            <div className="group text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500/30 to-emerald-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-emerald-500/30 group-hover:scale-110 group-hover:border-emerald-400/50 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-emerald-500/30">
                <span className="text-2xl font-bold text-emerald-400 group-hover:text-emerald-300 transition-colors">1</span>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-400 transition-colors">Planificación</h3>
              <p className="text-gray-400">
                Análisis del proyecto y diseño del plan de vuelo óptimo
              </p>
            </div>

            <div className="group text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500/30 to-emerald-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-emerald-500/30 group-hover:scale-110 group-hover:border-emerald-400/50 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-emerald-500/30">
                <span className="text-2xl font-bold text-emerald-400 group-hover:text-emerald-300 transition-colors">2</span>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-400 transition-colors">Captura de Datos</h3>
              <p className="text-gray-400">
                Vuelo con drones RTK y captura de imágenes de alta resolución
              </p>
            </div>

            <div className="group text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500/30 to-emerald-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-emerald-500/30 group-hover:scale-110 group-hover:border-emerald-400/50 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-emerald-500/30">
                <span className="text-2xl font-bold text-emerald-400 group-hover:text-emerald-300 transition-colors">3</span>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-400 transition-colors">Procesamiento</h3>
              <p className="text-gray-400">
                Fotogrametría avanzada y generación de productos cartográficos
              </p>
            </div>

            <div className="group text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500/30 to-emerald-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-emerald-500/30 group-hover:scale-110 group-hover:border-emerald-400/50 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-emerald-500/30">
                <span className="text-2xl font-bold text-emerald-400 group-hover:text-emerald-300 transition-colors">4</span>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-400 transition-colors">Entrega</h3>
              <p className="text-gray-400">
                Informes detallados y archivos en formatos profesionales
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Software & Tech Stack */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Herramientas</span>
            <h2 className="text-4xl font-bold text-slate-900 mt-3 mb-4">
              Software Profesional
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Utilizamos las mejores herramientas del mercado para procesamiento y análisis
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="group bg-gradient-to-br from-gray-50 to-emerald-50/30 p-6 rounded-xl text-center border border-gray-200 hover:border-emerald-300 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">📷</div>
              <h4 className="font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">Pix4D</h4>
              <p className="text-sm text-gray-600 mt-1">Fotogrametría</p>
            </div>
            <div className="group bg-gradient-to-br from-gray-50 to-emerald-50/30 p-6 rounded-xl text-center border border-gray-200 hover:border-emerald-300 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">🗺️</div>
              <h4 className="font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">Agisoft</h4>
              <p className="text-sm text-gray-600 mt-1">Modelos 3D</p>
            </div>
            <div className="group bg-gradient-to-br from-gray-50 to-emerald-50/30 p-6 rounded-xl text-center border border-gray-200 hover:border-emerald-300 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">🌍</div>
              <h4 className="font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">QGIS / ArcGIS</h4>
              <p className="text-sm text-gray-600 mt-1">Sistemas GIS</p>
            </div>
            <div className="group bg-gradient-to-br from-gray-50 to-emerald-50/30 p-6 rounded-xl text-center border border-gray-200 hover:border-emerald-300 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">📐</div>
              <h4 className="font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">AutoCAD Civil 3D</h4>
              <p className="text-sm text-gray-600 mt-1">Diseño CAD</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-br from-emerald-500 via-emerald-600 to-green-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            ¿Necesitas una Cotización?
          </h2>
          <p className="text-xl mb-10 text-emerald-50">
            Cuéntanos sobre tu proyecto y te enviaremos una propuesta personalizada
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="/contacto"
              className="px-8 py-4 bg-white text-emerald-600 rounded-xl font-semibold hover:bg-gray-100 transition-all shadow-xl hover:scale-105"
            >
              Solicitar Cotización
            </a>
            <a
              href="/proyectos"
              className="px-8 py-4 bg-emerald-700/50 backdrop-blur text-white rounded-xl font-semibold hover:bg-emerald-700 transition-all border border-white/20"
            >
              Ver Casos de Éxito
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
