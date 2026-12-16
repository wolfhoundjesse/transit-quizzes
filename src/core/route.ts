import { linesBetween, stopsBetween, type Network } from './network'

export interface Leg {
  from: string
  to: string
  /** Lines that run directly between the two stations without a change. */
  lineIds: string[]
  stops: number
}

export type RouteCheck =
  | { ok: true; legs: Leg[]; transfers: number }
  | { ok: false; reason: string; failedLeg?: { from: string; to: string } }

/**
 * Checks a rider's clicks: start station, each transfer station, end station.
 * Every pair of consecutive clicks must be joined by a single line.
 */
export function checkRoute(network: Network, clicks: string[]): RouteCheck {
  if (clicks.length < 2) return { ok: false, reason: 'Pick a start and an end station.' }
  for (const id of clicks) {
    if (!network.stations[id]) return { ok: false, reason: `Unknown station: ${id}` }
  }
  const legs: Leg[] = []
  for (let i = 0; i < clicks.length - 1; i++) {
    const from = clicks[i]
    const to = clicks[i + 1]
    const lines = linesBetween(network, from, to)
    if (lines.length === 0) {
      return {
        ok: false,
        reason: `No single line runs from ${network.stations[from].name} to ${network.stations[to].name}.`,
        failedLeg: { from, to },
      }
    }
    legs.push({
      from,
      to,
      lineIds: lines.map((l) => l.id),
      stops: Math.min(...lines.map((l) => stopsBetween(l, from, to))),
    })
  }
  return { ok: true, legs, transfers: legs.length - 1 }
}

export type Preference = 'fewest-transfers' | 'fewest-stops'

/**
 * The best route by one preference, breaking ties on the other.
 * Returned as clicks (start, transfers, end), the same shape a rider enters.
 */
export function bestRoute(
  network: Network,
  from: string,
  to: string,
  prefer: Preference = 'fewest-transfers',
): string[] | null {
  if (from === to) return [from]
  type Node = { station: string; path: string[]; transfers: number; stops: number }
  const cost = (n: Node) =>
    prefer === 'fewest-transfers' ? n.transfers * 1000 + n.stops : n.stops * 1000 + n.transfers
  const best = new Map<string, number>([[from, 0]])
  const queue: Node[] = [{ station: from, path: [from], transfers: -1, stops: 0 }]
  while (queue.length) {
    queue.sort((a, b) => cost(a) - cost(b))
    const node = queue.shift()!
    if (node.station === to) return node.path
    for (const line of network.lines) {
      if (!line.stations.includes(node.station)) continue
      for (const next of line.stations) {
        if (next === node.station) continue
        const candidate: Node = {
          station: next,
          path: [...node.path, next],
          transfers: node.transfers + 1,
          stops: node.stops + stopsBetween(line, node.station, next),
        }
        if (cost(candidate) < (best.get(next) ?? Infinity)) {
          best.set(next, cost(candidate))
          queue.push(candidate)
        }
      }
    }
  }
  return null
}

export interface RouteOption {
  clicks: string[]
  transfers: number
  stops: number
  /** Which preference this route wins on. */
  bestFor: Preference[]
}

/**
 * The fewest-transfers and fewest-stops routes, merged when they are the same.
 * Used to explain trade-offs after an answer.
 */
export function routeOptions(network: Network, from: string, to: string): RouteOption[] {
  const options: RouteOption[] = []
  for (const prefer of ['fewest-transfers', 'fewest-stops'] as const) {
    const clicks = bestRoute(network, from, to, prefer)
    if (!clicks) continue
    const same = options.find((o) => o.clicks.join() === clicks.join())
    if (same) {
      same.bestFor.push(prefer)
      continue
    }
    const check = checkRoute(network, clicks)
    if (!check.ok) continue
    options.push({
      clicks,
      transfers: check.transfers,
      stops: check.legs.reduce((sum, leg) => sum + leg.stops, 0),
      bestFor: [prefer],
    })
  }
  return options
}
