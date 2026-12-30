import type { LucideIcon } from 'lucide-react'
import { Cpu, Landmark, Users } from 'lucide-react'

export type Pillar = {
  id: string
  title: string
  icon: LucideIcon
  color: 'pitch' | 'var' | 'alert'
  tagline: string
  summary: string
  checks: string[]
  question: string
}

export const pillars: Pillar[] = [
  {
    id: 'tecnica',
    title: 'Revisabilidad Técnica',
    icon: Cpu,
    color: 'pitch',
    tagline: 'Herramienta, versión, datos, validación y márgenes de error.',
    summary:
      'Debe ser posible saber qué herramienta se usó y bajo qué condiciones produjo el resultado: qué significa el puntaje y qué no permite concluir.',
    checks: [
      'Identificación de la herramienta y su finalidad',
      'Versión del modelo',
      'Datos de entrada y variables consideradas',
      'Condiciones de validación',
      'Márgenes de error y limitaciones conocidas',
    ],
    question: '¿Qué representa esa puntuación y bajo qué condiciones fue producida?',
  },
  {
    id: 'procesal',
    title: 'Revisabilidad Procesal',
    icon: Users,
    color: 'var',
    tagline: 'Contradicción real de la defensa y pericias independientes.',
    summary:
      'La parte afectada debe tener una oportunidad real, no formal, de cuestionar los datos y la metodología antes de que se decida.',
    checks: [
      'Derecho real de contradicción de la defensa',
      'Posibilidad de señalar errores en los datos',
      'Acceso controlado frente al secreto comercial',
      'Pericias independientes',
      'Respuesta de la fiscalía a las objeciones',
    ],
    question: '¿Pudo la defensa controvertir el resultado antes de la decisión?',
  },
  {
    id: 'judicial',
    title: 'Revisabilidad Judicial',
    icon: Landmark,
    color: 'alert',
    tagline: 'Motivación propia: el juez no delega en la predicción.',
    summary:
      'El juez valora de forma independiente la relevancia y confiabilidad del resultado. La responsabilidad no se desplaza al proveedor ni al operador.',
    checks: [
      'Valoración independiente del resultado',
      'Motivación propia, verificable y pertinente',
      'Explicitar límites y valor asignado',
      'Prohibición de delegar la decisión en predicciones automatizadas',
      'Superar la mera “firma al pie”',
    ],
    question: '¿Puede el juez explicar, con razones propias, qué valor le atribuye?',
  },
]

export type Precedent = {
  id: string
  name: string
  court: string
  year: string
  citation: string
  topic: string
  summary: string
  takeaway: string
  sourceUrl: string
}

export const precedents: Precedent[] = [
  {
    id: 'loomis',
    name: 'State v. Loomis',
    court: 'Corte Suprema de Wisconsin (EE. UU.)',
    year: '2016',
    citation: '881 N.W.2d 749 (Wis. 2016)',
    sourceUrl: 'https://www.wicourts.gov/sc/opinion/DisplayDocument.pdf?content=pdf&seqNo=171690',
    topic: 'Evaluación de riesgo · COMPAS',
    summary:
      'Examinó el uso del instrumento COMPAS en la determinación de la pena. Permitió su consideración bajo advertencias y limitaciones, sin admitir que el puntaje sustituya el razonamiento judicial.',
    takeaway:
      'No versó sobre prisión preventiva: muestra las dificultades que aparecen cuando una evaluación de riesgo opaca interviene en una decisión penal.',
  },
  {
    id: 'ewert',
    name: 'Ewert v. Canada',
    court: 'Corte Suprema de Canadá',
    year: '2018',
    citation: '2018 SCC 30, [2018] 2 S.C.R. 165',
    sourceUrl: 'https://www.scc-csc.ca/cases-dossiers/search-recherche/37233/',
    topic: 'Instrumentos actuariales · validez poblacional',
    summary:
      'Abordó el uso de instrumentos actuariales de evaluación respecto de personas indígenas privadas de libertad y la necesidad de examinar su validez para esa población.',
    takeaway:
      'Un instrumento no puede presumirse válido para cualquier grupo por haber sido desarrollado o usado en otro contexto.',
  },
  {
    id: 'bverfg',
    name: 'BVerfG — Análisis automatizado de datos',
    court: 'Tribunal Constitucional Federal de Alemania',
    year: '2023',
    citation: '1 BvR 1547/19, 1 BvR 2634/20 (16/02/2023)',
    sourceUrl: 'https://www.bundesverfassungsgericht.de/SharedDocs/Entscheidungen/EN/2023/02/rs20230216_1bvr154719en.html',
    topic: 'Análisis policial automatizado · Hesse y Hamburgo',
    summary:
      'Examinó normas de Hesse y Hamburgo sobre análisis automatizado de datos policiales y advirtió que ese tratamiento puede intensificar la vigilancia estatal.',
    takeaway:
      'Exige bases legales suficientemente determinadas, límites y garantías acordes con la intensidad de la injerencia.',
  },
  {
    id: 'bridges',
    name: 'R (Bridges) v. South Wales Police',
    court: 'Corte de Apelación de Inglaterra y Gales',
    year: '2020',
    citation: '[2020] EWCA Civ 1058',
    sourceUrl: 'https://caselaw.nationalarchives.gov.uk/ewca/civ/2020/1058',
    topic: 'Reconocimiento facial automatizado',
    summary: 'Examinó el uso policial de reconocimiento facial automatizado en espacios públicos del Reino Unido.',
    takeaway:
      'La tecnología de vigilancia no vuelve neutrales las decisiones estatales ni elimina la obligación de justificar necesidad y proporcionalidad.',
  },
  {
    id: 'glukhin',
    name: 'Glukhin v. Rusia',
    court: 'Tribunal Europeo de Derechos Humanos',
    year: '2023',
    citation: 'Solicitud n.º 11596/17 (04/07/2023)',
    sourceUrl: 'https://hudoc.echr.coe.int/eng?i=001-225655',
    topic: 'Reconocimiento facial · protesta pacífica',
    summary:
      'Abordó la utilización de reconocimiento facial contra una persona que había participado en una protesta pacífica.',
    takeaway: 'La capacidad técnica de identificar no amplía por sí misma las facultades jurídicas del Estado.',
  },
  {
    id: 'schufa',
    name: 'SCHUFA Holding',
    court: 'Tribunal de Justicia de la Unión Europea',
    year: '2023',
    citation: 'C-634/21 (07/12/2023)',
    sourceUrl: 'https://publications.europa.eu/resource/cellar/acd82fb9-94e3-11ee-b164-01aa75ed71a1.0011.05/DOC_1',
    topic: 'Puntuación automatizada · influencia material',
    summary:
      'Examinó la elaboración automatizada de puntuaciones crediticias y la relevancia que adquieren en decisiones de terceros.',
    takeaway:
      'Un puntaje formalmente “auxiliar” puede tener influencia material decisiva. Criterio comparativo, no precedente penal directo.',
  },
  {
    id: 'bayarri',
    name: 'Bayarri vs. Argentina',
    court: 'Corte Interamericana de Derechos Humanos',
    year: '2008',
    citation: 'Excepción Preliminar, Fondo, Reparaciones y Costas (30/10/2008)',
    sourceUrl: 'https://www.corteidh.or.cr/docs/casos/articulos/seriec_187_esp.pdf',
    topic: 'Prisión preventiva · límites convencionales',
    summary:
      'Reafirmó los límites que rigen la privación cautelar de la libertad y la necesidad de evitar que se convierta en una respuesta punitiva anticipada.',
    takeaway: 'La prisión preventiva exige razones procesales concretas, necesidad y proporcionalidad.',
  },
]

export type Norm = { id: string; name: string; scope: string; detail: string; sourceUrl: string }

const constitutionUrl = 'https://www.argentina.gob.ar/normativa/nacional/ley-24430-804/texto'

export const norms: Norm[] = [
  {
    id: 'cn18',
    name: 'Art. 18 CN',
    sourceUrl: constitutionUrl,
    scope: 'Constitución Nacional',
    detail: 'Debido proceso, inviolabilidad de la defensa en juicio y principio de inocencia.',
  },
  {
    id: 'cn19',
    name: 'Art. 19 CN',
    sourceUrl: constitutionUrl,
    scope: 'Constitución Nacional',
    detail: 'Principio de reserva y derecho penal de acto: se juzgan conductas, no personalidades ni condiciones de vida.',
  },
  {
    id: 'cn43',
    name: 'Art. 43 CN',
    sourceUrl: constitutionUrl,
    scope: 'Constitución Nacional',
    detail: 'Hábeas data: conocer, rectificar y suprimir datos personales falsos o discriminatorios.',
  },
  {
    id: 'cn75',
    name: 'Art. 75 inc. 22 CN',
    sourceUrl: constitutionUrl,
    scope: 'Constitución Nacional',
    detail: 'Jerarquía constitucional de los tratados de derechos humanos, incluida la Convención Americana (CADH).',
  },
  {
    id: 'ley25326',
    name: 'Ley 25.326',
    sourceUrl: 'https://www.argentina.gob.ar/normativa/nacional/ley-25326-64790/texto',
    scope: 'Protección de los Datos Personales',
    detail: 'Calidad, exactitud y finalidad de los datos; límites al tratamiento automatizado de información personal.',
  },
  {
    id: 'cppf',
    name: 'CPPF (arts. 220, 221 y 222)',
    sourceUrl: 'https://www.argentina.gob.ar/normativa/nacional/ley-27063-239340/actualizacion',
    scope: 'Código Procesal Penal Federal',
    detail:
      'Medidas de coerción y peligros procesales (fuga y entorpecimiento). Implementación progresiva: no es aplicable automáticamente a procesos provinciales.',
  },
  {
    id: 'ley27785',
    name: 'Ley 27.785',
    sourceUrl: 'https://www.argentina.gob.ar/normativa/nacional/ley-27785-410382/texto',
    scope: 'Modificación del CPPF',
    detail:
      'Incorporó el art. 222 bis (peligro de reiteración delictiva). Una categoría legal no autoriza a delegar su ponderación en un sistema automatizado.',
  },
]

export type AiRule = { id: string; name: string; status: string; sourceUrl: string; rule: string; inCase: string }

const aiActUrl = 'https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=OJ:L_202401689'

// Resúmenes propios de los textos oficiales; el Reglamento europeo se usa solo como comparación.
export const aiRules: AiRule[] = [
  {
    id: 'ley25326-20',
    name: 'Ley 25.326, art. 20',
    status: 'Argentina · vigente',
    sourceUrl: 'https://www.argentina.gob.ar/normativa/nacional/ley-25326-64790/texto',
    rule:
      'Una decisión judicial que valore conductas humanas no puede tener como único fundamento el resultado de un tratamiento informatizado de datos que defina el perfil o la personalidad de alguien. El acto contrario es insanablemente nulo.',
    inCase:
      'La fiscalía presenta el 0,89 como un refuerzo, no como el único fundamento. La prueba de sustracción sirve para comprobarlo: sin el puntaje, solo queda la gravedad abstracta del hecho.',
  },
  {
    id: 'ria-5',
    name: 'Reglamento de IA, art. 5.1.d',
    status: 'Unión Europea · aplicable desde febrero de 2025',
    sourceUrl: aiActUrl,
    rule:
      'Prohíbe evaluar el riesgo de que una persona cometa un delito basándose únicamente en su perfil o en rasgos de su personalidad. No alcanza a los sistemas que apoyan una valoración humana ya basada en hechos objetivos y verificables, vinculados con una actividad delictiva.',
    inCase:
      'La primera pregunta sería en qué se apoya el puntaje. Si se quita el registro ajeno, quedan variables como el barrio y el nivel educativo, no hechos de Mateo.',
  },
  {
    id: 'ria-anexo3',
    name: 'Reglamento de IA, anexo III',
    status: 'Unión Europea · exigible desde diciembre de 2027',
    sourceUrl: aiActUrl,
    rule:
      'Clasifica como de alto riesgo, entre otros, los sistemas policiales que estiman si alguien cometerá un delito o reincidirá sin apoyarse solo en su perfil, y los que ayudan a una autoridad judicial a interpretar los hechos y el derecho.',
    inCase:
      'El modelo del ejemplo estima reincidencia. Con esa finalidad, la validación, los datos y el margen de error dejan de ser un detalle técnico.',
  },
  {
    id: 'ria-14',
    name: 'Reglamento de IA, art. 14',
    status: 'Unión Europea · exigible desde diciembre de 2027',
    sourceUrl: aiActUrl,
    rule:
      'Quien supervisa un sistema de alto riesgo debe poder entender sus límites, advertir el sesgo de automatización y descartar el resultado.',
    inCase:
      'Es la diferencia entre un juez que revisa la jugada y uno que firma al pie de lo que marca la pantalla.',
  },
  {
    id: 'ria-86',
    name: 'Reglamento de IA, art. 86',
    status: 'Unión Europea · para sistemas de alto riesgo del anexo III',
    sourceUrl: aiActUrl,
    rule:
      'La persona afectada por ciertas decisiones apoyadas en estos sistemas puede pedir una explicación clara del papel que tuvo la IA y de los elementos principales de la decisión. Admite excepciones legales.',
    inCase:
      'La defensa de Mateo necesita esa información para cuestionar el 0,89: qué datos entraron, cuánto pesaron y qué lugar ocuparon en el pedido.',
  },
]

// Límites que la propia monografía le reconoce a la propuesta.
export const limits = [
  { title: 'No decide por el juez', detail: 'Quien juzga valora el resultado y funda la decisión con razones propias. Esa responsabilidad no pasa al desarrollador, al proveedor ni a quien opera la herramienta.' },
  { title: 'No es otra inteligencia artificial', detail: 'No se trata de crear un sistema que controle a otro, sino de garantías para que las personas puedan examinar, discutir y valorar un resultado.' },
  { title: 'No da una solución automática', detail: 'Un defecto técnico no produce por sí solo la nulidad del procedimiento ni la libertad del imputado. La consecuencia depende de su gravedad y del papel que tuvo el sistema.' },
  { title: 'No es una fórmula', detail: 'La prueba de sustracción es un criterio para controlar los argumentos. No reemplaza los requisitos legales de cada medida.' },
  { title: 'No exige abrir siempre el código fuente', detail: 'Puede haber intereses legítimos de propiedad intelectual o de seguridad. Para eso existen el acceso controlado y los peritos independientes, sin vaciar el derecho de defensa.' },
  { title: 'No prohíbe la tecnología', detail: 'La inteligencia artificial puede ordenar información y asistir en una investigación. El control es más intenso cuanto más afecta el resultado los derechos de una persona.' },
  { title: 'No reemplaza la ley vigente', detail: 'Es una propuesta académica que busca precisar cómo deben operar las garantías existentes. Todavía no es una norma.' },
]

export const doctrine = [
  { topic: 'Garantías penales', authors: 'Luigi Ferrajoli · Eugenio Raúl Zaffaroni · Günther Jakobs · Jesús-María Silva Sánchez' },
  { topic: 'Crítica de los sistemas algorítmicos', authors: 'Cathy O’Neil, Weapons of Math Destruction · Virginia Eubanks · Frank Pasquale' },
]
