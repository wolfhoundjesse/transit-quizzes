import { describe, expect, it } from 'vitest'
import { bestRoute, checkRoute } from '../../core/route'
import { checkAnswer } from '../../core/quiz'
import { network } from './network'
import { questions } from './questions'

describe('D.C. Metro routes', () => {
  it('accepts New Carrollton -> L\'Enfant Plaza -> Gallery Place -> NoMa (four clicks)', () => {
    const result = checkRoute(network, ['new-carrollton', 'lenfant-plaza', 'gallery-place', 'noma-gallaudet'])
    expect(result.ok).toBe(true)
    if (result.ok) {
      expect(result.transfers).toBe(2)
      expect(result.legs.map((l) => l.lineIds)).toEqual([['orange'], ['green', 'yellow'], ['red']])
      expect(result.legs[2].stops).toBe(3)
    }
  })

  it('rejects a leg that needs a transfer the rider skipped', () => {
    const result = checkRoute(network, ['new-carrollton', 'noma-gallaudet'])
    expect(result.ok).toBe(false)
  })

  it('finds the one-transfer route via Metro Center', () => {
    expect(bestRoute(network, 'new-carrollton', 'noma-gallaudet')).toEqual(['new-carrollton', 'metro-center', 'noma-gallaudet'])
  })

  it('grades a full answer, including the start and end stations', () => {
    const q = questions[0]
    expect(checkAnswer(network, q, ['new-carrollton', 'metro-center', 'noma-gallaudet']).correct).toBe(true)
    expect(checkAnswer(network, q, ['landover', 'metro-center', 'noma-gallaudet']).correct).toBe(false)
  })
})
