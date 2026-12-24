import type { ReactNode } from 'react'

/** Una escena del caso: número y título a un lado, contenido al otro. */
export default function Scene({ number, name, title, children }: { number: number; name: string; title: ReactNode; children: ReactNode }) {
  return (
    <article className="grid gap-x-10 gap-y-5 border-t border-slate-700 py-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:py-16">
      <header>
        <p className="font-mono text-sm font-semibold text-slate-300">{number} · {name}</p>
        <h3 className="mt-2 font-serif text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl">{title}</h3>
      </header>
      <div className="min-w-0 max-w-[70ch] space-y-5 leading-relaxed text-slate-200">{children}</div>
    </article>
  )
}
