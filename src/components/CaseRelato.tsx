import { useLocale, useTranslation } from '../i18n'
import { AlertOctagon, ArrowRight, HelpCircle } from 'lucide-react'
import GlossaryTerm from './GlossaryTerm'
import Scene from './Scene'
import SectionHeader from './SectionHeader'
import { formatScore, fullScore, mateoProfile, riskConcepts, scoreFactors, technicalGaps } from '../data/caso'
import { precedents } from '../data/erae'

const comparedCases = precedents.filter(({ id }) => ['loomis', 'ewert', 'bverfg'].includes(id))

export default function CaseRelato() {
  const t = useTranslation()
  const locale = useLocale()
  const displayedScore = formatScore(fullScore.total, locale)

  return (
    <section id="caso" className="relative border-t border-slate-800 pt-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          chapter={t('Caso Mateo')}
          tone="alert"
          title={t('Una estadística puede convertirse en una celda')}
          intro={t('Caso hipotético, dinámicas reales. El {0} es un puntaje inventado para el relato: no mide el peligro procesal ni la suficiencia de un pedido de prisión preventiva.', displayedScore)}
        />

        <Scene number={1} name={t('El caso')} title={t('Mateo, 23 años, sin causas penales')}>
          <p>
            {t('Durante años corrió por una cancha de tierra con la camiseta de un club de inferiores. No llegó a primera: se lesionó, trabajó de repartidor, volvió al barrio. Nunca tuvo una causa penal.')}
          </p>
          <div className="rounded-xl border border-slate-700 bg-paper p-5 text-ink">
            <p className="text-sm font-semibold text-alert-ink">{t('Caso hipotético')}</p>
            <p className="mt-2 font-mono text-xs text-slate-300">{t('Expte. N° 0089/26 · Juzgado de Garantías')}</p>
            <p className="mt-1 font-semibold">{t('Ministerio Público Fiscal c/ Mateo s/ medidas de coerción')}</p>
            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
              {mateoProfile.map(({ k, v }) => (
                <div key={k} className="border-t border-slate-700 pt-2">
                  <dt className="text-xs text-slate-300">{t(k)}</dt>
                  <dd className="text-sm font-medium">{t(v)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Scene>

        <Scene number={2} name={t('El puntaje')} title={t('Un sistema lo clasifica como persona de riesgo elevado')}>
          <p className="font-mono text-5xl font-bold leading-none tabular-nums text-alert-ink sm:text-6xl">
            {displayedScore} <span className="text-2xl text-slate-300">{t('/ 1,00')}</span>
          </p>
          <p>
            {t('Durante la investigación, un sistema de inteligencia artificial le asigna ese')}{' '}
            <GlossaryTerm term="score">{t('puntaje algorítmico')}</GlossaryTerm>.{' '}
            {t('Nadie le explicó cómo se calculó, qué datos se usaron ni qué margen de error tiene.')}
          </p>
        </Scene>

        <Scene number={3} name={t('El pedido')} title={t('La fiscalía pide prisión preventiva')}>
          <p>
            {t('El fiscal sostiene que el algoritmo “refuerza” el peligro procesal y pide la')}{' '}
            <GlossaryTerm term="detention">{t('prisión preventiva')}</GlossaryTerm>.{' '}
            {t('La defensa objeta y pide conocer los datos, las variables y la versión del modelo. El juez duda.')}
          </p>
          <p>{t('El pedido mezcla tres ideas que jurídicamente no son equivalentes:')}</p>
          <dl className="divide-y divide-slate-700 border-y border-slate-700">
            {riskConcepts.map(({ k, v }) => (
              <div key={k} className="grid gap-1 py-3 sm:grid-cols-[12rem_1fr] sm:gap-4">
                <dt className="font-semibold text-ink">{t(k)}</dt>
                <dd>{t(v)}</dd>
              </div>
            ))}
          </dl>
          <p>{t('El modelo del ejemplo estima reincidencia. Un puntaje alto no demuestra, por sí solo, que exista peligro de fuga ni de entorpecimiento.')}</p>
        </Scene>

        <Scene number={4} name={t('La caja negra')} title={t('Qué hay detrás del {0}', displayedScore)}>
          <div className="flex items-end gap-4">
            <p className="font-mono text-5xl font-bold leading-none tabular-nums text-alert-ink sm:text-6xl">{fullScore.wrongShare}%</p>
            <p className="leading-snug text-ink">{t('del puntaje sale de un registro policial que no es de Mateo.')}</p>
          </div>
          <div className="flex h-4 overflow-hidden rounded-full" aria-hidden>
            {scoreFactors.map((f) => (
              <div
                key={f.id}
                style={{ width: `${(f.weight / fullScore.total) * 100}%` }}
                className={`h-full border-r-2 border-night ${f.kind === 'erroneo' ? 'bg-alert' : 'bg-slate-600'}`}
              />
            ))}
          </div>
          <ul className="divide-y divide-slate-700">
            {scoreFactors.map((f) => {
              const wrong = f.kind === 'erroneo'
              const Icon = wrong ? AlertOctagon : HelpCircle
              return (
                <li key={f.id} className="flex items-start gap-3 py-3">
                  <Icon className={`mt-1 h-4 w-4 shrink-0 ${wrong ? 'text-alert-ink' : 'text-slate-300'}`} aria-hidden />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-ink">
                      {t(f.label)}{' '}
                      <span className="inline-block text-sm font-normal text-slate-300">
                        ({wrong ? t('Dato erróneo') : <GlossaryTerm term="proxy" />})
                      </span>
                    </p>
                    <p className="text-sm text-slate-300">{t(f.detail)}</p>
                  </div>
                  <span className="font-mono text-sm font-bold tabular-nums text-ink">+{formatScore(f.weight, locale)}</span>
                </li>
              )
            })}
          </ul>
          <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {technicalGaps.map(({ k, v }) => (
              <div key={k} className="border-t border-slate-700 pt-2">
                <dt className="font-semibold text-ink">{t(k)}</dt>
                <dd className="text-sm">{t(v)}</dd>
              </div>
            ))}
          </dl>
          <p>
            <strong className="text-ink">{t('Hallazgo:')}</strong> {t('el puntaje combina un registro que no pertenece a Mateo con condiciones sociales que funcionan como aproximaciones indirectas. Un sistema penal debe juzgar')}{' '}
            <em>{t('conductas probadas, no semejanzas calculadas')}</em>.
          </p>
        </Scene>

        <Scene number={5} name={t('Más allá de Mateo')} title={t('No es un caso aislado')}>
          <p>
            {t('Mateo es un personaje, pero los sistemas de evaluación de riesgo, el reconocimiento facial y el análisis predictivo policial ya se usan en investigaciones penales de distintos países. Los tribunales empezaron a ponerles condiciones.')}
          </p>
          <ul className="divide-y divide-slate-700 border-y border-slate-700">
            {comparedCases.map((p) => (
              <li key={p.id} className="py-4">
                <p className="font-serif text-xl font-semibold text-ink">{p.name}</p>
                <p className="text-sm text-slate-300">{t(p.court)} · {p.year}</p>
                <p className="mt-2">{t(p.summary)}</p>
              </li>
            ))}
          </ul>
          <a href="#fuentes" className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-ink underline underline-offset-4">
            {t('Ver todas las fuentes')} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
          </a>
        </Scene>
      </div>
    </section>
  )
}
