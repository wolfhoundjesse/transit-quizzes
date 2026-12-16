import * as maplibregl from 'maplibre-gl'
import type { GeoJSONSource } from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
// MapLibre 6 finds its worker relative to its own module, which breaks once Vite
// pre-bundles it. Have Vite bundle the worker itself and hand MapLibre the URL.
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import { useEffect, useRef } from 'react'
import type { CityFeature } from '../theme'

/**
 * First pass at the "a bit of both" map: a real street map with 3D buildings,
 * parks and place names (OpenFreeMap, OpenStreetMap data), with the rail
 * network drawn on top. Styling per city is the next thing we iterate on.
 */
maplibregl.setWorkerUrl(workerUrl)

const BASE_STYLE = 'https://tiles.openfreemap.org/styles/liberty'

interface Props {
  city: CityFeature
  selected: string[]
  onStationClick: (stationId: string) => void
}

export function CityMap({ city, selected, onStationClick }: Props) {
  const container = useRef<HTMLDivElement>(null)
  const map = useRef<maplibregl.Map | null>(null)
  const clickRef = useRef(onStationClick)
  clickRef.current = onStationClick

  useEffect(() => {
    if (!container.current) return
    const m = new maplibregl.Map({
      container: container.current,
      style: BASE_STYLE,
      center: city.center,
      zoom: city.zoom,
      pitch: 45,
      bearing: -12,
    })
    map.current = m
    m.addControl(new maplibregl.NavigationControl({ visualizePitch: true }))
    m.on('load', () => {
      const { stations, lines } = city.network
      m.addSource('lines', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: lines.map((line) => ({
            type: 'Feature',
            properties: { color: line.color, name: line.name },
            geometry: { type: 'LineString', coordinates: line.stations.map((id) => stations[id].coord) },
          })),
        },
      })
      m.addLayer({
        id: 'lines',
        type: 'line',
        source: 'lines',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': ['get', 'color'], 'line-width': 6, 'line-opacity': 0.9 },
      })
      m.addSource('stations', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: Object.values(stations).map((st) => ({
            type: 'Feature',
            properties: { id: st.id, name: st.name, selected: false },
            geometry: { type: 'Point', coordinates: st.coord },
          })),
        },
      })
      m.addLayer({
        id: 'stations',
        type: 'circle',
        source: 'stations',
        paint: {
          'circle-radius': ['case', ['get', 'selected'], 9, 6],
          'circle-color': ['case', ['get', 'selected'], city.theme.colors.accent, '#ffffff'],
          'circle-stroke-color': city.theme.colors.text,
          'circle-stroke-width': 2,
        },
      })
      m.addLayer({
        id: 'station-labels',
        type: 'symbol',
        source: 'stations',
        layout: { 'text-field': ['get', 'name'], 'text-font': ['Noto Sans Regular'], 'text-size': 12, 'text-offset': [0, 1.2], 'text-anchor': 'top' },
        paint: { 'text-color': city.theme.colors.text, 'text-halo-color': '#ffffff', 'text-halo-width': 1.5 },
      })
      m.on('click', 'stations', (e) => {
        const id = e.features?.[0]?.properties?.id
        if (typeof id === 'string') clickRef.current(id)
      })
      m.on('mouseenter', 'stations', () => (m.getCanvas().style.cursor = 'pointer'))
      m.on('mouseleave', 'stations', () => (m.getCanvas().style.cursor = ''))
    })
    return () => m.remove()
  }, [city])

  useEffect(() => {
    const m = map.current
    const source = m?.isStyleLoaded() ? (m.getSource('stations') as GeoJSONSource | undefined) : undefined
    if (!source) return
    source.setData({
      type: 'FeatureCollection',
      features: Object.values(city.network.stations).map((st) => ({
        type: 'Feature',
        properties: { id: st.id, name: st.name, selected: selected.includes(st.id) },
        geometry: { type: 'Point', coordinates: st.coord },
      })),
    })
  }, [city, selected])

  return <div ref={container} className="city-map" />
}
