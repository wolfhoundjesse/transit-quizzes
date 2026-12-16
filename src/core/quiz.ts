import { checkRoute, routeOptions, type RouteCheck, type RouteOption } from './route'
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
  | {
      correct: true
      route: Extract<RouteCheck, { ok: true }>
      stops: number
      /** Other good routes between the same stations, for the trade-off explanation. */
      alternatives: RouteOption[]
    }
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
  const from = clicks[0]
  const to = clicks[clicks.length - 1]
  const alternatives = routeOptions(network, from, to).filter((o) => o.clicks.join() !== clicks.join())
  const stops = route.legs.reduce((sum, leg) => sum + leg.stops, 0)
  return { correct: true, route, stops, alternatives }
}
