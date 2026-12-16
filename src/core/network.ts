/** Longitude, latitude (GeoJSON order). */
export type LngLat = [number, number]

export interface Station {
  id: string
  name: string
  coord: LngLat
}

/**
 * One service pattern of a line, with its stations in running order.
 * A line with branches is modelled as several patterns.
 */
export interface LinePattern {
  id: string
  /** The name riders use, e.g. "Orange Line", "Central line", "A train". */
  name: string
  color: string
  stations: string[]
}

export interface Network {
  stations: Record<string, Station>
  lines: LinePattern[]
}

/** Every line pattern that serves both stations. */
export function linesBetween(network: Network, a: string, b: string): LinePattern[] {
  return network.lines.filter(
    (line) => a !== b && line.stations.includes(a) && line.stations.includes(b),
  )
}

/** Number of stops between two stations on one line pattern. */
export function stopsBetween(line: LinePattern, a: string, b: string): number {
  return Math.abs(line.stations.indexOf(a) - line.stations.indexOf(b))
}
