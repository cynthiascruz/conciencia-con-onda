// Public facts checked on 2026-11-28. Photos belong to the linked venues.
// This catalogue contains no user records, ratings or accessibility certifications.
export const DEMO_MODE = import.meta.env.VITE_DEMO_MODE !== 'false'
const visita3 = 'https://www.3museos.com/planea-tu-visita/'
const horarios3 = 'https://www.3museos.com/horarios-y-tarifas/'
const sobre3 = 'https://www.3museos.com/sobre-3-museos/'
export const categoriasReales = [
  { _id: 'museo', nombre: 'Museo' },
  { _id: 'parque', nombre: 'Parque' },
]
const museo = categoriasReales[0]
const parque = categoriasReales[1]
const horario3 = 'Mar–Sáb 10:00–18:00 · Dom 10:00–20:00 · Lun cerrado'
const pendientes = 'La fuente consultada no detalla servicios de accesibilidad. Confirma con el recinto antes de tu visita.'
export const lugaresReales = [
  {
    _id: 'real-marco', nombre: 'Museo MARCO', categoria: museo,
    direccion: 'Zuazua y Jardón s/n, Centro, Monterrey, Nuevo León, C.P. 64000',
    descripcion: 'Arte contemporáneo en el centro de Monterrey. El museo presenta exposiciones, cursos y una guía digital para recorrer sus espacios.',
    url_img: '/lugares/marco.jpg', url_sitioweb: 'https://www.marco.org.mx/visita/',
    horario: 'Mar–Dom 10:00–18:00 · Mié hasta 20:00 · Lun cerrado',
    caracteristicas_accesibilidad: ['baño accesible'],
    notaAccesibilidad: 'MARCO informa que dispone de sanitarios accesibles en cada planta. Último acceso: 45 minutos antes del cierre.',
    fuentes: [{ nombre: 'MARCO · Visita y servicios', url: 'https://www.marco.org.mx/visita/' }],
    creditoFoto: 'Museo MARCO',
  },
  {
    _id: 'real-fundidora', nombre: 'Parque Fundidora', categoria: parque,
    direccion: 'Av. Fundidora y Adolfo Prieto s/n, Col. Obrera, Monterrey, Nuevo León, C.P. 64010',
    descripcion: 'Parque público que conserva parte del patrimonio industrial de Monterrey. Reúne áreas verdes, espacios culturales y una ciclopista para disfrutar la ciudad.',
    url_img: '/lugares/fundidora.jpg', url_sitioweb: 'https://www.parquefundidora.org/contacto/',
    horario: 'Todos los días 06:00–22:00 · Entrada al parque gratuita',
    caracteristicas_accesibilidad: [], notaAccesibilidad: pendientes,
    fuentes: [{ nombre: 'Parque Fundidora · Ubicación y horarios', url: 'https://www.parquefundidora.org/contacto/' }],
    creditoFoto: 'Parque Fundidora',
  },
  {
    _id: 'real-historia', nombre: 'Museo de Historia Mexicana', categoria: museo,
    direccion: 'Dr. Coss 445 Sur, Centro, Monterrey, Nuevo León, C.P. 64000',
    descripcion: 'Un recorrido por la historia de México, desde las culturas prehispánicas hasta el siglo XX. Forma parte del conjunto cultural 3 Museos.',
    url_img: '/lugares/historia.jpg', url_sitioweb: sobre3 + 'museo-de-historia-mexicana/',
    horario: horario3, caracteristicas_accesibilidad: ['rampa de acceso'],
    notaAccesibilidad: '3 Museos identifica una rampa de acceso para el Museo de Historia Mexicana. Consulta directamente cualquier apoyo adicional que necesites.',
    fuentes: [{ nombre: '3 Museos · Museo de Historia Mexicana', url: sobre3 + 'museo-de-historia-mexicana/' }, { nombre: 'Accesos', url: visita3 }, { nombre: 'Horarios', url: horarios3 }],
    creditoFoto: '3 Museos',
  },
  {
    _id: 'real-horno3', nombre: 'Museo del Acero Horno 3', categoria: museo,
    direccion: 'Interior de Parque Fundidora, Av. Fundidora y Adolfo Prieto, Col. Obrera, Monterrey, Nuevo León',
    descripcion: 'Ciencia, tecnología e historia industrial dentro de Parque Fundidora. El antiguo alto horno es hoy un museo dedicado a la experiencia del acero.',
    url_img: '/lugares/horno3.jpg', url_sitioweb: 'https://www.horno3.org/',
    horario: 'Mar–Jue 11:00–18:00 · Vie–Dom 12:00–19:00 · Lun cerrado',
    caracteristicas_accesibilidad: [], notaAccesibilidad: pendientes,
    fuentes: [{ nombre: 'Horno 3 · Sitio oficial y horarios', url: 'https://www.horno3.org/' }],
    creditoFoto: 'Museo del Acero Horno 3',
  },
  {
    _id: 'real-mune', nombre: 'Museo del Noreste (MUNE)', categoria: museo,
    direccion: 'Diego de Montemayor 445 Sur, Centro, Monterrey, Nuevo León, C.P. 64000',
    descripcion: 'Un viaje por la historia de Nuevo León, Coahuila, Tamaulipas y Texas. Su recorrido conecta distintos niveles mediante rampas, junto al Paseo Santa Lucía.',
    url_img: '/lugares/mune.jpg', url_sitioweb: sobre3 + 'museo-del-noreste/',
    horario: horario3, caracteristicas_accesibilidad: ['rampa de acceso'],
    notaAccesibilidad: 'El sitio oficial describe mezanines conectados por rampas y señala una rampa de acceso al MUNE.',
    fuentes: [{ nombre: '3 Museos · Historia y recorrido del MUNE', url: sobre3 + 'museo-del-noreste/' }, { nombre: 'Accesos', url: visita3 }, { nombre: 'Horarios', url: horarios3 }, { nombre: 'Secretaría de Cultura · Ubicación', url: 'https://sic.gob.mx/lista.php?estado_id=19&municipio_id=-1&table=museo' }],
    creditoFoto: '3 Museos',
  },
  {
    _id: 'real-palacio', nombre: 'Museo del Palacio', categoria: museo,
    direccion: 'Palacio de Gobierno, 5 de Mayo s/n, Centro, Monterrey, Nuevo León, C.P. 64000',
    descripcion: 'Historia de Nuevo León en el Palacio de Gobierno. Sus salas exploran los procesos sociales, políticos y económicos que han dado forma al estado.',
    url_img: '/lugares/palacio.jpg', url_sitioweb: sobre3 + 'museo-del-palacio/',
    horario: horario3 + ' · Entrada gratuita',
    caracteristicas_accesibilidad: [],
    notaAccesibilidad: '3 Museos indica el acceso por 5 de Mayo. Su guía general menciona rampas y/o elevadores, sin asignar servicios concretos a este recinto; confirma antes de acudir.',
    fuentes: [{ nombre: '3 Museos · Museo del Palacio', url: sobre3 + 'museo-del-palacio/' }, { nombre: 'Accesos', url: visita3 }, { nombre: 'Horarios', url: horarios3 }],
    creditoFoto: '3 Museos',
  },
].map(lugar => ({ ...lugar, verificado: false, estado: 'Aprobado', demo: true, fechaConsulta: '28 de noviembre de 2026' }))

export function consultarDemo(endpoint, options = {}) {
  if (options.method && options.method !== 'GET') {
    throw new Error('Demo de portafolio: el registro, el inicio de sesión y los cambios no están habilitados.')
  }
  const path = endpoint.split('?')[0]
  if (path === '/api/lugares') return structuredClone(lugaresReales)
  if (path === '/api/categorias') return structuredClone(categoriasReales)
  if (path === '/api/resenas/conteos') return {}
  if (path.startsWith('/api/resenas')) return []
  if (path.startsWith('/api/lugares/')) {
    const lugar = lugaresReales.find(l => l._id === path.split('/').pop())
    if (lugar) return structuredClone(lugar)
  }
  throw new Error('Esta función requiere un servidor y no está disponible en la demo.')
}
