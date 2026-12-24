import { useTranslation } from '../i18n'
import SectionHeader from './SectionHeader'
import { limits } from '../data/erae'

export default function Limits() {
  const t = useTranslation()
  return (
    <section id="limites" className="relative border-t border-slate-800 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          chapter={`9 · ${t('Los límites')}`}
          tone="var"
          title={t('Lo que el ERAE no hace')}
          intro={t('El estándar ordena la revisión de un resultado algorítmico. No resuelve el caso ni reemplaza a quien decide.')}
        />
        <dl className="grid gap-x-10 md:grid-cols-2">
          {limits.map(({ title, detail }) => (
            <div key={title} className="border-t border-slate-700 py-6">
              <dt className="font-serif text-xl font-semibold text-ink">{t(title)}</dt>
              <dd className="mt-2 max-w-[60ch] leading-relaxed text-slate-200">{t(detail)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
