import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { LOCALES } from '~/constants/locales'

const keys = (file: string) =>
  Object.keys(
    JSON.parse(readFileSync(resolve('i18n/locales', file), 'utf8')),
  ).sort()

describe('i18n/locales', () => {
  it.each(LOCALES)('$code translates every English key', ({ file }) => {
    expect(keys(file)).toEqual(keys('en.json'))
  })
})
