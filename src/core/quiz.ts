import { checkRoute, type RouteCheck } from './route'
import type { Network } from './network'

export type Difficulty = 'easy' | 'medium' | 'hard'

/**
 * A place in a question. "Concrete" names it outright ("14th St & U St NW");
 * "abstract" describes it ("a big outdoor market").
 */
export interface Place {
  concrete: string
  abstract: string
  /** Stations that count as getting to (or starting from) this place. */
  stations: string[]
  coord?: [number, number]
  infoUrl?: string
  /** Link only. Nothing about events is stored. */
  eventsUrl?: string
}

export interface Question {
  id: string
  difficulty: Difficulty
  from: Place
  to: Place
}

/** Easy: concrete to concrete. Medium: concrete start, abstract end. Hard: both abstract. */
export function promptFor(q: Question): { from: string; to: string } {
  return {
    from: q.difficulty === 'hard' ? q.from.abstract : q.from.concrete,
    to: q.difficulty === 'easy' ? q.to.concrete : q.to.abstract,
  }
}

export type AnswerCheck =
  | { correct: true; route: Extract<RouteCheck, { ok: true }> }
  | { correct: false; reason: string }

export function checkAnswer(network: Network, q: Question, clicks: string[]): AnswerCheck {
  const route = checkRoute(network, clicks)
  if (!route.ok) return { correct: false, reason: route.reason }
  if (!q.from.stations.includes(clicks[0])) {
    return { correct: false, reason: 'That is not the closest station to where you start.' }
  }
  if (!q.to.stations.includes(clicks[clicks.length - 1])) {
    return { correct: false, reason: 'That station is not near where you are going.' }
  }
  return { correct: true, route }
}
