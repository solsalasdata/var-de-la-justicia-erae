import { useTranslation } from '../i18n'
import TeacherPrompt from './TeacherPrompt'
import { BrainCircuit, ExternalLink, GraduationCap, Mail, MapPin, Trophy } from 'lucide-react'
import SectionHeader from './SectionHeader'

const committee = ['José Ignacio Pastores', 'Adolfo Iriarte Yanicelli', 'Ana María Basualdo']

// Con `photo` muestra la foto; sin ella, las iniciales.
function Portrait({ initials, photo }: { initials: string; photo?: string }) {
  const frame = 'h-20 w-20 shrink-0 rounded-full border border-slate-700 sm:h-24 sm:w-24'
  return photo
    ? <img src={photo} alt="" width={96} height={96} loading="lazy" className={`${frame} object-cover`} />
    : <span aria-hidden className={`${frame} grid place-items-center bg-mist font-serif text-2xl font-semibold text-ink`}>{initials}</span>
}

export default function Credits() {
  const t = useTranslation()
  return (
    <section id="creditos" className="relative border-t border-slate-800/60 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          chapter={t("Ficha técnica")}
          tone="var"
          title={t("Derecho penal y ciencia de datos, en la misma cancha")}
          intro={t("Una monografía jurídica que cruzó la frontera de su disciplina para desentrañar la opacidad de los algoritmos.")}
        />

        <article className="card mb-6 p-6 sm:p-8">
          <h3 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">{t("De qué trata la monografía")}</h3>
          <div className="mt-4 max-w-[70ch] space-y-4 leading-relaxed text-slate-200">
            <p>{t("¿Cómo se cuestiona una conclusión cuyos fundamentos no pueden examinarse? La monografía estudia esa pregunta cuando un sistema de inteligencia artificial evalúa a una persona en un proceso penal, desde las garantías argentinas y con apoyo en el derecho comparado.")}</p>
            <p>{t("Sostiene que la supervisión humana formal no basta: lo que el sistema aporta a una decisión, y sus límites, deben poder revisarse y discutirse. Por eso propone el ERAE, un estándar que examina el resultado en tres planos, técnico, procesal y judicial, sin sustituir a quien juzga.")}</p>
          </div>
        </article>

        <div className="grid gap-6 md:grid-cols-2">
          <article className="card relative overflow-hidden p-6 sm:p-8">
            <div className="flex items-center gap-4 sm:gap-5">
              <Portrait initials="GC" photo="/galilea-churquina.jpg" />
              <div className="min-w-0">
                <h3 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">Galilea Selena Churquina</h3>
                <p className="mt-1 text-sm font-semibold text-pitch-deep">{t("Autora de la monografía")}</p>
              </div>
            </div>
            <div className="mt-5 space-y-3 text-sm leading-relaxed text-slate-300">
              <p>{t("Estudiante avanzada de Abogacía en la Universidad Católica de Salta (UCASAL), con especial interés en Derecho Penal, Derechos Humanos, Derecho Internacional y la relación entre el Derecho y las nuevas tecnologías.")}</p>
              <p>{t("Ganadora de un concurso internacional de investigación jurídica, con participación en espacios académicos, institucionales y de liderazgo. Interesada en la investigación, la innovación, el compromiso social y la formación interdisciplinaria.")}</p>
              <p>{t("Con una visión orientada a integrar el Derecho, las Relaciones Internacionales y la tecnología, busca desarrollar una trayectoria profesional con perspectiva global, pensamiento crítico y vocación de transformación.")}</p>
            </div>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden />
                Jujuy, Argentina
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden />
                <a href="mailto:degalilea03@gmail.com" className="font-mono text-pitch-deep hover:underline">
                  degalilea03@gmail.com
                </a>
              </li>
            </ul>
          </article>

          <article className="card relative overflow-hidden p-6 sm:p-8">
            <div className="flex items-center gap-4 sm:gap-5">
              <Portrait initials="SS" photo="/sol-salas.jpg" />
              <div className="min-w-0">
                <h3 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">Lic. Sol Brenda Salas</h3>
                <p className="mt-1 text-sm font-semibold text-var-soft">{t("Colaboración técnica en IA y Ciencia de Datos")}</p>
              </div>
            </div>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
              <li className="flex gap-2.5">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden />
                {t("Licenciada en Ciencia de Datos, Universidad Católica de Salta (UCASAL)")}
              </li>
              <li className="flex gap-2.5">
                <BrainCircuit className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden />
                {t("Especialista en Inteligencia Artificial, Visión por Computadora y auditoría algorítmica")}
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden />
                <a href="mailto:sol.salas.data@gmail.com" className="font-mono text-pitch-deep hover:underline">
                  sol.salas.data@gmail.com
                </a>
              </li>
              <li className="flex gap-2.5">
                <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden />
                <a href="https://www.linkedin.com/in/sol-salas-ds/" className="font-semibold text-pitch-deep underline underline-offset-4">
                  LinkedIn
                </a>
              </li>
            </ul>
            <p className="mt-5 border-l-2 border-var/60 pl-4 font-serif text-sm italic leading-relaxed text-slate-400">
              {t('“Tu agudeza técnica en inteligencia artificial y tu mirada fueron indispensables para desentrañar la opacidad de los algoritmos.” — Agradecimientos de la monografía')}
            </p>
          </article>
        </div>

        <article className="tv-led relative mt-6 overflow-hidden rounded-2xl border-4 border-slate-800 p-6 sm:p-10">
          <Trophy className="absolute -bottom-6 -right-6 h-48 w-48 text-var/10" aria-hidden />
          <div className="relative">
            <div>
              <h3 className="font-serif text-3xl font-bold text-ink sm:text-4xl">
                {t('1.er Premio · Categoría Monografías')}
              </h3>
              <p className="mt-1 text-sm font-semibold text-var-soft">{t("Fallo oficial del Comité Evaluador")}</p>
              <p className="mt-3 max-w-2xl leading-relaxed text-slate-300">
                {t("Congreso Internacional")} <em>“Inteligencia Artificial en la Justicia: Innovación y Justicia”</em> ·
                Tucumán, Argentina · <span className="font-mono text-var-soft">{t("12–13 de noviembre de 2026")}</span>
              </p>
              <div className="mt-6">
                <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-slate-400">{t("Comité evaluador")}</p>
                <ul className="flex flex-wrap gap-2">
                  {committee.map((name) => (
                    <li
                      key={name}
                      className="rounded-full border border-slate-700 bg-night/60 px-3.5 py-1.5 text-sm font-medium text-slate-200"
                    >
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </article>
      </div>
      <TeacherPrompt section="creditos" />
    </section>
  )
}
