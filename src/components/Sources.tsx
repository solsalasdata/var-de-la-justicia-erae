import { useTranslation } from '../i18n'
import GlossaryTerm from './GlossaryTerm'
import SectionHeader from './SectionHeader'
import { aiRules, doctrine, norms, precedents } from '../data/erae'

const link = 'mt-2 inline-block text-sm font-semibold text-ink underline underline-offset-4'

export default function Sources() {
  const t = useTranslation()
  return (
    <section id="fuentes" className="relative border-t border-slate-800 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          chapter={t('Fuentes')}
          tone="var"
          title={t('Normas, fallos y doctrina')}
          intro={t('Las principales fuentes de la monografía, con enlace al texto oficial de cada norma y fallo.')}
        />

        <h3 className="font-serif text-2xl font-semibold text-ink">{t('Normativa argentina')}</h3>
        <ul className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {norms.map((n) => (
            <li key={n.id} className="border-t border-slate-700 pt-3">
              <h4 className="font-semibold text-ink">{n.name}</h4>
              <p className="text-sm text-slate-300">{n.id === 'ley27785' ? t(n.scope) : n.scope}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                {n.id === 'cn18' ? <><GlossaryTerm term="dueProcess" />{t(', inviolabilidad de la defensa en juicio y principio de inocencia.')}</> : t(n.detail)}
              </p>
              <a href={n.sourceUrl} className={link}>{t('Texto oficial:')} {n.name}</a>
            </li>
          ))}
        </ul>

        <h3 className="mt-14 font-serif text-2xl font-semibold text-ink">{t('IA y decisiones automatizadas')}</h3>
        <p className="mt-2 max-w-[75ch] text-slate-200">{t('Qué dicen la ley argentina y el Reglamento europeo de IA, aplicado al caso Mateo')}.</p>
        <ul className="mt-5 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {aiRules.map((r) => (
            <li key={r.id} className="border-t border-slate-700 pt-3">
              <h4 className="font-semibold text-ink">{t(r.name)}</h4>
              <p className="text-sm text-slate-300">{t(r.status)}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">{t(r.rule)}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                <strong className="text-ink">{t('En el caso Mateo')}:</strong> {t(r.inCase)}
              </p>
              <a href={r.sourceUrl} className={link}>{t('Texto oficial:')} {t(r.name)}</a>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-[75ch] text-sm leading-relaxed text-slate-200">
          {t('El Reglamento europeo no rige en Argentina: se incluye como comparación. Los resúmenes no reemplazan los textos oficiales y el cruce con el caso ficticio tiene fines académicos.')}{' '}
          {t('Fechas de alto riesgo según el')}{' '}
          <a href="https://eur-lex.europa.eu/legal-content/ES/ALL/?uri=OJ%3AL_202601744" className="font-semibold text-ink underline underline-offset-4">
            {t('Reglamento (UE) 2026/1744')}
          </a>.
        </p>

        <h3 className="mt-14 font-serif text-2xl font-semibold text-ink">{t('Jurisprudencia comparada')}</h3>
        <ul className="mt-5 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {precedents.map((p) => (
            <li key={p.id} className="border-t border-slate-700 pt-3">
              <h4 className="font-serif text-xl font-semibold italic text-ink">{p.name}</h4>
              <p className="text-sm text-slate-300">{t(p.court)} · {p.citation}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">{t(p.summary)}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                <strong className="text-ink">{t('Aporte al ERAE')}:</strong> {t(p.takeaway)}
              </p>
              <a href={p.sourceUrl} className={link}>{t('Fuente oficial:')} {p.name}</a>
            </li>
          ))}
        </ul>

        <h3 className="mt-14 font-serif text-2xl font-semibold text-ink">{t('Doctrina')}</h3>
        <dl className="mt-5 grid gap-x-10 gap-y-6 md:grid-cols-2">
          {doctrine.map(({ topic, authors }) => (
            <div key={topic} className="border-t border-slate-700 pt-3">
              <dt className="font-semibold text-ink">{t(topic)}</dt>
              <dd className="mt-1 text-slate-200">{authors}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-14 max-w-[75ch] border-t border-slate-700 pt-5 leading-relaxed text-slate-200">
          {t('Caso hipotético con fines académicos. El desglose del puntaje y la resolución son ilustrativos y reconstruyen la aplicación del ERAE propuesta en la monografía.')}
        </p>
      </div>
    </section>
  )
}
