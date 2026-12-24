import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import Sources from './Sources'
import { norms, precedents } from '../data/erae'

afterEach(cleanup)

it('muestra cada norma y cada fallo con su enlace oficial, sin desplegables', () => {
  render(<Sources />)
  for (const { name, sourceUrl } of [...norms, ...precedents]) {
    expect(screen.getByRole('heading', { level: 4, name })).toBeTruthy()
    expect(screen.getByRole('link', { name: new RegExp(`oficial: ${name.replace(/[.()]/g, '\\$&')}$`) }).getAttribute('href')).toBe(sourceUrl)
  }
})
