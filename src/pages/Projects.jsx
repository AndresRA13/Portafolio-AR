import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X, Search, Sparkles, Filter, Eye, Layers, CheckCircle2, Code2, Globe } from 'lucide-react';

const projectsList = [
  {
    id: 1,
    title: 'PSG Shop — E-Commerce',
    category: 'Full Stack',
    image: 'https://i.postimg.cc/vZ4cxmQ6/image.png',
    description: 'Plataforma completa de comercio electrónico de moños y accesorios con carrito de compras reactivo, gestión de usuarios, pasarela de pagos integrada con PayPal y panel de administración.',
    technologies: ['React JS', 'Firebase', 'Tailwind CSS', 'PayPal API', 'Stripe'],
    demoLink: 'https://psg-sena.vercel.app/',
    githubLink: '#',
    featured: true,
  },
  {
    id: 6,
    title: 'Moto Fix',
    category: 'Full Stack',
    image: 'https://i.postimg.cc/SKjBtK2Y/image.png',
    description: 'Software PWA para taller de motos, con inventario, ventas con factura, capacidad de administrar ordenes de trabajo, mecanicos, reportes y estadistica de clientes.',
    technologies: ['HTML', 'CSS', 'Javascript', 'Firebase DB', 'PWA ServiceWorker'],
    demoLink: 'https://moto-fix-system.vercel.app/',
    githubLink: '#',
    featured: true,
  },
  {
    id: 2,
    title: 'CineTV — Streaming Hub',
    category: 'Entertainment',
    image: 'https://i.postimg.cc/59GtVBFG/image.png',
    description: 'Plataforma multimedia para exploración de películas y series de televisión con trailers en vivo, listados por tendencia y buscador en tiempo real.',
    technologies: ['HTML', 'CSS', 'Javascript', 'TMDB API', 'PWA ServiceWorker'],
    demoLink: 'https://cinemovietv.netlify.app/',
    githubLink: '#',
    featured: false,
  },
  {
    id: 3,
    title: 'Finova Finances',
    category: 'PWA & Mobile',
    image: 'https://i.postimg.cc/Kv2yvFV6/image.png',
    description: 'PWA para administrar gastos personales, crear fondos, gastos & ingresos, meta de ahorro, deudas, inversiones, presupuestos, estadisticas y reportes.',
    technologies: ['HTML', 'CSS', 'Javascript', 'Firebase JS', 'PWA ServiceWorker'],
    demoLink: 'https://finovafinances.netlify.app/',
    githubLink: '#',
    featured: false,
  },
  {
    id: 4,
    title: 'DrawyScanner',
    category: 'PWA & Mobile',
    image: 'https://i.postimg.cc/1XT1ksL9/image.png',
    description: 'Aplicación web progresiva (PWA) para escaneo y creación de codigos QR.',
    technologies: ['HTML', 'CSS', 'JavaScript ES6+', 'PWA ServiceWorker'],
    demoLink: 'https://drawyscanner.netlify.app/',
    githubLink: '#',
    featured: false,
  },
  {
    id: 5,
    title: 'Todli — Task Manager',
    category: 'Landing',
    image: 'https://i.postimg.cc/VkBfpwd2/image.png',
    description: 'Gestor dinámico de tareas y metas personales con tableros interactivos, recordatorios y un tiempo estimado para realizar dichas tareas',
    technologies: ['HTML', 'CSS', 'Javascript', 'PWA ServiceWorker'],
    demoLink: 'https://todli.netlify.app/',
    githubLink: '#',
    featured: false,
  },
  {
    id: 7,
    title: 'Zypno Notes',
    category: 'PWA & Mobile',
    image: 'https://i.postimg.cc/1t104W76/image.png',
    description: 'Aplicación ultra rápida para toma de notas con formato rich text, categorización por etiquetas y sincronización instantánea en la nube.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Firebase', 'LocalStorage', 'PWA ServiceWorker'],
    demoLink: 'https://zypno.netlify.app/',
    githubLink: '#',
    featured: false,
  },
  {
    id: 8,
    title: 'Oryx Player',
    category: 'Mobile APK',
    image: 'https://i.postimg.cc/KvtNL3gc/image.png',
    description: 'Aplicación Android reproductor de musica con caracteristicas como Cambiar el BPM y la tonalidad de cualquier canción tambien Ajusta cada frecuencia a tu gusto profesional y Afinador, Drum Machine y Metrónomo Pro.',
    technologies: ['Kotlin', 'Java', 'Firebase db'],
    demoLink: 'https://oryxplayer.netlify.app/',
    githubLink: '#',
    featured: false,
  },
  {
    id: 9,
    title: 'ScentCore Perfums',
    category: 'PWA & Mobile',
    image: 'https://i.postimg.cc/mrXbtqMz/image.png',
    description: 'Software de perfumeria para el manejo de ventas, inventarios, productos, facturas y reportes',
    technologies: ['HTML', 'CSS', 'Javascript', 'Firebase Db'],
    demoLink: 'https://scentcore.netlify.app/',
    githubLink: '#',
    featured: false,
  },
  {
    id: 10,
    title: 'PortaFolio AR',
    category: 'Landing',
    image: 'https://i.postimg.cc/RVfYS7tJ/image.png',
    description: 'Portafolio Personal',
    technologies: ['React', 'Javascript', 'Tailwind CSS'],
    demoLink: 'https://andresra13.github.io/Portafolio-AR/',
    githubLink: '#',
    featured: false,
  },
  {
    id: 11,
    title: 'ArkTech Labs',
    category: 'Landing',
    image: 'https://i.postimg.cc/ry5GzQfZ/image.png',
    description: 'Web de Agencia de Desarrollo de software',
    technologies: ['HTML', 'CSS', 'Javascript'],
    demoLink: 'https://arktechlabs.netlify.app/',
    githubLink: '#',
    featured: false,
  },
  {
    id: 12,
    title: 'ARMusic Academy',
    category: 'Landing',
    image: 'https://i.postimg.cc/tTxcsWfj/image.png',
    description: 'Web de Academia de Musica',
    technologies: ['HTML', 'CSS', 'Javascript'],
    demoLink: 'https://academia-armusic.netlify.app/',
    githubLink: '#',
    featured: false,
  },
];

const categories = ['Todos', 'Full Stack', 'Landing', 'Entertainment', 'PWA & Mobile', 'Mobile APK'];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const projectsRef = useRef(null);

  const projectsPerPage = 6;

  // Lock body scroll, hide navbar & listen to Escape key when modal is active
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('modal-open');
    } else {
      document.body.style.overflow = '';
      document.body.classList.remove('modal-open');
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  // Filter logic
  const filteredProjects = projectsList.filter((proj) => {
    const matchesCategory = activeCategory === 'Todos' || proj.category === activeCategory;
    const matchesSearch = proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.technologies.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const indexOfLastProject = currentPage * projectsPerPage;
  const indexOfFirstProject = indexOfLastProject - projectsPerPage;
  const currentProjects = filteredProjects.slice(indexOfFirstProject, indexOfLastProject);
  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  return (
    <section ref={projectsRef} className="min-h-screen py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <span className="px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-cyan-400 text-xs font-bold font-mono tracking-wider uppercase border border-blue-500/20">
            Portafolio Seleccionado
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 dark:text-white">
            Proyectos <span className="text-gradient-primary">Destacados</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg">
            Una sección de mis trabajos en desarrollo de software, desde aplicaciones de comercio electrónico y PWAs.
          </p>
        </motion.div>

        {/* Filter and Search Bar */}
        <div className="mb-12 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">

            {/* Category Filter Pills */}
            <div className="flex flex-wrap justify-center gap-2 p-1.5 rounded-2xl glass-card border border-gray-200/80 dark:border-white/10 w-full md:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${activeCategory === cat
                    ? 'bg-gradient-to-r from-blue-700 to-sky-500 text-white shadow-md'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Buscar por nombre o tecnología..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-card text-xs sm:text-sm text-gray-800 dark:text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 border border-gray-200/80 dark:border-white/10"
              />
            </div>

          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">
          <AnimatePresence mode="popLayout">
            {currentProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group glass-card glass-card-hover rounded-3xl overflow-hidden border border-gray-200/80 dark:border-white/10 flex flex-col justify-between"
              >
                {/* Image & Overlay */}
                <div className="relative aspect-video overflow-hidden bg-gray-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>

                  {/* Category & Featured Badge */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white font-mono text-[10px] font-bold uppercase tracking-wider border border-white/20">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-mono text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-xs">
                        <Sparkles size={10} /> Top
                      </span>
                    )}
                  </div>

                  {/* View Details Hover Button */}
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-blue-600/30 backdrop-blur-xs cursor-pointer"
                  >
                    <span className="px-5 py-2.5 rounded-full bg-white text-gray-900 font-bold text-xs shadow-xl flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                      <Eye size={16} /> Ver Detalles
                    </span>
                  </button>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors mb-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Tags */}
                  <div className="pt-2">
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 text-[11px] font-medium border border-gray-200/60 dark:border-white/5"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-200/60 dark:border-white/10 text-xs font-bold">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-blue-600 dark:text-cyan-400 hover:underline cursor-pointer"
                      >
                        <span>Detalles</span>
                        <Eye size={14} />
                      </button>

                      {project.demoLink !== '#' ? (
                        <a
                          href={project.demoLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-cyan-400"
                        >
                          <span>Demo</span>
                          <ExternalLink size={14} />
                        </a>
                      ) : (
                        <span className="text-gray-400 font-normal">Privado</span>
                      )}
                    </div>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {currentProjects.length === 0 && (
          <div className="text-center py-16 glass-card rounded-3xl max-w-lg mx-auto">
            <Layers className="mx-auto text-gray-400 mb-4" size={48} />
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">No se encontraron proyectos</h3>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
              Prueba con otro término de búsqueda o categoría.
            </p>
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-8">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                onClick={() => {
                  setCurrentPage(i + 1);
                  projectsRef.current?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`w-10 h-10 rounded-xl text-xs font-bold transition-all cursor-pointer ${currentPage === i + 1
                  ? 'bg-gradient-to-r from-blue-700 to-sky-500 text-white shadow-lg shadow-blue-500/30'
                  : 'glass-card text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800'
                  }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}

      </div>

      {/* PORTAL MODAL RENDERED AT BODY LEVEL (Z-INDEX 99999 OVER NAVBAR) */}
      {selectedProject && createPortal(
        <AnimatePresence>
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-6 overflow-y-auto">

            {/* Dark Blur Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/90 backdrop-blur-xl z-[99999]"
            />

            {/* Modal Dialog Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 30 }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
              className="relative z-[100000] bg-white dark:bg-[#0c101d] w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border border-gray-200 dark:border-white/15 my-auto max-h-[90vh] flex flex-col"
            >

              {/* Modal Fixed Top Header Bar */}
              <div className="px-6 py-4 bg-gray-100/90 dark:bg-[#090d16]/90 backdrop-blur-md border-b border-gray-200/80 dark:border-white/10 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-cyan-400 text-xs font-mono font-bold uppercase border border-blue-500/20">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-base sm:text-xl font-extrabold text-gray-900 dark:text-white truncate max-w-[200px] sm:max-w-md">
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-xl bg-gray-200/80 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors flex items-center gap-1.5 text-xs font-bold cursor-pointer"
                  title="Cerrar modal (Esc)"
                >
                  <span>Cerrar</span>
                  <X size={16} />
                </button>
              </div>

              {/* Scrollable Body Content */}
              <div className="p-5 sm:p-8 overflow-y-auto space-y-6 flex-1">

                {/* High Quality Project Showcase Image */}
                <div className="relative aspect-video w-full max-h-[380px] rounded-2xl overflow-hidden bg-gray-900 border border-gray-200/60 dark:border-white/10 shadow-lg group">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent opacity-40"></div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <h4 className="text-xs font-mono font-bold uppercase text-gray-500 dark:text-gray-400 tracking-wider flex items-center gap-2">
                    <Layers size={14} className="text-blue-500" />
                    <span>Descripción del Proyecto</span>
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
                    {selectedProject.description}
                  </p>
                </div>

                {/* Technologies */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono font-bold uppercase text-gray-500 dark:text-gray-400 tracking-wider flex items-center gap-2">
                    <Code2 size={14} className="text-sky-500" />
                    <span>Tecnologías Empleadas</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-3.5 py-1.5 rounded-xl bg-blue-500/10 text-blue-600 dark:text-cyan-400 text-xs font-semibold border border-blue-500/20"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features List */}
                <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200/60 dark:border-white/5 space-y-2">
                  <div className="text-xs font-mono font-bold text-gray-700 dark:text-gray-300 uppercase">
                    Puntos Clave del Software
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-600 dark:text-gray-400">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                      <span>Diseño Responsive Total (Mobile/Tablet/PC)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                      <span>Arquitectura limpia y componentes modulares</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                      <span>Despliegue activo y producción en vivo</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                      <span>Optimización SEO y rendimiento Lighthouse</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Modal Fixed Footer Action Bar */}
              <div className="p-4 sm:p-6 bg-gray-100/90 dark:bg-[#090d16]/90 backdrop-blur-md border-t border-gray-200/80 dark:border-white/10 flex flex-col sm:flex-row gap-3 shrink-0">
                {selectedProject.demoLink !== '#' ? (
                  <a
                    href={selectedProject.demoLink}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500 text-white font-bold text-sm text-center shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    <Globe size={18} />
                    <span>Visitar Sitio Web (Demo)</span>
                    <ExternalLink size={14} />
                  </a>
                ) : (
                  <div className="flex-1 py-3 rounded-xl bg-gray-200 dark:bg-gray-800 text-gray-500 dark:text-gray-400 font-semibold text-sm text-center">
                    Demo Privado
                  </div>
                )}

                {selectedProject.githubLink !== '#' ? (
                  <a
                    href={selectedProject.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-3 rounded-xl glass-card font-bold text-sm text-gray-800 dark:text-gray-200 text-center flex items-center justify-center gap-2 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
                  >
                    <Github size={18} />
                    <span>Ver Código en GitHub</span>
                  </a>
                ) : (
                  <div className="flex-1 py-3 rounded-xl glass-card text-gray-400 font-normal text-xs text-center flex items-center justify-center">
                    Repositorio privado
                  </div>
                )}
              </div>

            </motion.div>
          </div>
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
};

export default Projects;
