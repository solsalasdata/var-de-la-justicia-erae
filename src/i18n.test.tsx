import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { LocaleContext, useTranslation } from './i18n'
import messages from './messages.en'

function Example() {
  const t = useTranslation()
  return <p>{t('Qué hay detrás del {0}', '0.89')}</p>
}

test('localizes a message with a changing score', () => {
  render(<LocaleContext.Provider value={{ locale: 'en', messages }}><Example /></LocaleContext.Provider>)
  expect(screen.getByText('What is behind the 0.89')).toBeTruthy()
})
