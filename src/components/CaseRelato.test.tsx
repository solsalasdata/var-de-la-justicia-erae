import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import CaseRelato from './CaseRelato'
import CaseResolution from './CaseResolution'

afterEach(cleanup)

it('cuenta el caso de corrido, en orden y sin controles de reproducción', () => {
  render(<CaseRelato />)
  expect(screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)).toEqual([
    'Mateo, 23 años, sin causas penales',
    'Un sistema lo clasifica como persona de riesgo elevado',
    'La fiscalía pide prisión preventiva',
    'Qué hay detrás del 0,89',
    'No es un caso aislado',
  ])
  expect(screen.queryByRole('button', { name: /relato|jugada|Ver todo/ })).toBeNull()
})

it('muestra la resolución y sus fundamentos sin tener que abrirlos', () => {
  render(<CaseResolution />)
  expect(screen.getByText(/RECHAZAR el pedido de prisión preventiva/)).toBeTruthy()
  expect(screen.getByText(/una predicción no es una prueba/)).toBeTruthy()
  expect(screen.getAllByText('Retirado')).toHaveLength(1)
})
