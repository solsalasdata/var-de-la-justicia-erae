import { useLocale, useTranslation } from '../i18n'
import { CheckCircle2 } from 'lucide-react'
import GlossaryTerm from './GlossaryTerm'
import SectionHeader from './SectionHeader'
import { defenseFacts, formatScore, fullScore, prosecutionGrounds } from '../data/caso'

export default function CaseResolution() {
  const t = useTranslation()
  const locale = useLocale()
  const displayedScore = formatScore(fullScore.total, locale)

  return (
    <section id="resolucion" className="relative border-t border-slate-800 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          chapter={`8 · ${t('Mateo, otra vez')}`}
          title={t('¿Qué queda si se retira el puntaje?')}
          intro={t('“Si se elimina el resultado algorítmico del razonamiento judicial, ¿subsisten fundamentos fácticos y jurídicos independientes?”')}
        />
        <p className="max-w-[70ch] leading-relaxed text-slate-200">
          {t('Con esa pregunta trabaja la')} <GlossaryTerm term="subtraction">{t('prueba de sustracción argumental')}</GlossaryTerm>.{' '}
          {t('Aplicada al pedido contra Mateo, da este resultado:')}
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-slate-700 bg-paper p-5 sm:p-6">
            <h3 className="font-serif text-xl font-semibold text-ink">{t('Argumentos de la fiscalía')}</h3>
            <ul className="mt-4 space-y-3">
              {prosecutionGrounds.map((g) => (
                <li key={g.label}>
                  <p className={g.algorithmic ? 'text-slate-300 line-through' : 'text-ink'}>{t(g.label, displayedScore)}</p>
                  <p className="text-sm font-semibold text-alert-ink">
                    {g.algorithmic ? t('Retirado') : t('No acredita peligro de fuga ni entorpecimiento')}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-slate-700 bg-paper p-5 sm:p-6">
            <h3 className="font-serif text-xl font-semibold text-ink">{t('Lo que sí consta en el expediente')}</h3>
            <ul className="mt-4 space-y-2.5 text-ink">
              {defenseFacts.map((f) => (
                <li key={f} className="flex gap-2.5">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-pitch-deep" aria-hidden /> {t(f)}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-6 max-w-[70ch] leading-relaxed text-slate-200">
          {t('Retirado el puntaje, desaparecen las razones para restringir la libertad: indicio serio de que la decisión habría sido')} <strong className="text-ink">{t('delegada materialmente')}</strong> {t('en la herramienta.')}
        </p>

        <div className="mt-14 grid gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
          <div>
            <h3 className="font-serif text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl">{t('El juez rechaza la prisión preventiva')}</h3>
            <p className="mt-3 leading-relaxed text-slate-200">{t('El juez pide un cuarto intermedio. Cuando vuelve, no dice que el algoritmo miente: dice algo más preciso.')}</p>
          </div>
          <div className="rounded-xl border border-slate-700 bg-paper p-5 text-ink sm:p-8">
            <p className="text-sm font-semibold text-alert-ink">{t('Caso hipotético')}</p>
            <p className="mt-1 text-sm text-slate-300">{t('Extracto de la resolución · Audiencia de medidas de coerción')}</p>
            <div className="mt-5 space-y-4 font-serif leading-relaxed">
              <p>
                <strong>{t('Y vistos:')}</strong>{' '}
                {t('el pedido de prisión preventiva formulado por la fiscalía respecto de Mateo, de 23 años, sustentado en un informe automatizado que lo clasifica con un puntaje de')} {displayedScore} {t('/ 1,00.')}
              </p>
              <p><strong>{t('Y considerando:')}</strong></p>
              <ol className="list-decimal space-y-3 pl-5 marker:font-mono">
                <li>
                  {t('Que rige el')} <strong>{t('principio de inocencia')}</strong> {t('(art. 18 CN; art. 8.2 CADH, art. 75 inc. 22 CN): la prisión preventiva es excepcional, exige razones procesales concretas, necesidad y proporcionalidad, y no puede operar como pena anticipada (Corte IDH,')} <em>Bayarri vs. Argentina</em>).
                </li>
                <li>
                  {t('Que conforme al')} <strong>{t('derecho penal de acto')}</strong> {t('(art. 19 CN) la coerción no puede fundarse en condiciones de vida, domicilio, escolaridad o entorno del imputado.')}
                </li>
                <li>
                  {t('Que el informe no satisface el')} <strong>{t('Estándar de Revisabilidad Algorítmica Efectiva')}</strong>{t(': contiene un registro policial que no corresponde al imputado, emplea variables territoriales y sociales cuya pertinencia no fue explicada, carece de validación local y fue diseñado para estimar reincidencia, no peligro de fuga ni de entorpecimiento.')}
                </li>
                <li>
                  {t('Que aplicada la')} <strong>{t('prueba de sustracción argumental')}</strong>{t(', no subsisten elementos fácticos autónomos que acrediten los peligros procesales invocados.')}
                </li>
                <li>
                  {t('Que una predicción no es una prueba; que un perfil no es un hecho; que la libertad no puede depender de un número que nadie puede explicar.')}
                </li>
              </ol>
              <p><strong>{t('Resuelvo')}:</strong></p>
              <p className="font-semibold">{t('I. RECHAZAR el pedido de prisión preventiva.')} {t('Mateo continuará el proceso en libertad.')}</p>
              <p>{t('II. Excluir el informe algorítmico como fundamento de la medida de coerción.')}</p>
            </div>
          </div>
        </div>
        <p className="mx-auto mt-14 max-w-3xl font-serif text-xl leading-relaxed text-ink sm:text-2xl">
          {t('Mateo sale del juzgado bajo la lluvia. En la vereda, un nene juega a la pelota contra una pared. Mateo hace una gambeta imaginaria y sigue caminando. Su futuro permanece abierto.')}
        </p>
      </div>
    </section>
  )
}
