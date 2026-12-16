import type { Network } from '../../core/network'

/**
 * SAMPLE ONLY: a hand-entered slice of the Metro around downtown, enough to
 * build and test the quiz engine. Step 2 replaces this with the full system
 * generated from OpenStreetMap data.
 */
const s = (id: string, name: string, lng: number, lat: number) => [id, { id, name, coord: [lng, lat] as [number, number] }] as const

export const network: Network = {
  stations: Object.fromEntries([
    s('new-carrollton', 'New Carrollton', -76.8718, 38.948),
    s('landover', 'Landover', -76.8911, 38.9343),
    s('cheverly', 'Cheverly', -76.9165, 38.9166),
    s('deanwood', 'Deanwood', -76.9354, 38.9078),
    s('minnesota-ave', 'Minnesota Ave', -76.9469, 38.899),
    s('stadium-armory', 'Stadium-Armory', -76.9772, 38.8866),
    s('potomac-ave', 'Potomac Ave', -76.9853, 38.8812),
    s('eastern-market', 'Eastern Market', -76.9959, 38.8846),
    s('capitol-south', 'Capitol South', -77.0051, 38.8851),
    s('federal-center-sw', 'Federal Center SW', -77.0158, 38.885),
    s('lenfant-plaza', "L'Enfant Plaza", -77.0219, 38.8848),
    s('smithsonian', 'Smithsonian', -77.028, 38.8881),
    s('federal-triangle', 'Federal Triangle', -77.0281, 38.8932),
    s('metro-center', 'Metro Center', -77.0281, 38.8983),
    s('mcpherson-sq', 'McPherson Square', -77.0336, 38.9013),
    s('farragut-west', 'Farragut West', -77.0406, 38.9014),
    s('navy-yard', 'Navy Yard-Ballpark', -77.0051, 38.8765),
    s('waterfront', 'Waterfront', -77.0175, 38.8762),
    s('archives', 'Archives', -77.0219, 38.8938),
    s('gallery-place', 'Gallery Place', -77.0219, 38.8983),
    s('mt-vernon-sq', 'Mt Vernon Sq', -77.0219, 38.9054),
    s('shaw-howard-u', 'Shaw-Howard U', -77.0219, 38.9134),
    s('u-street', 'U Street', -77.0286, 38.917),
    s('columbia-heights', 'Columbia Heights', -77.0325, 38.9285),
    s('pentagon', 'Pentagon', -77.0538, 38.8693),
    s('farragut-north', 'Farragut North', -77.0397, 38.9032),
    s('judiciary-sq', 'Judiciary Square', -77.0166, 38.8961),
    s('union-station', 'Union Station', -77.0074, 38.8977),
    s('noma-gallaudet', 'NoMa-Gallaudet U', -77.003, 38.907),
    s('rhode-island-ave', 'Rhode Island Ave', -76.9959, 38.921),
  ]),
  lines: [
    {
      id: 'orange', name: 'Orange Line', color: '#ED8B00',
      stations: ['new-carrollton', 'landover', 'cheverly', 'deanwood', 'minnesota-ave', 'stadium-armory', 'potomac-ave', 'eastern-market', 'capitol-south', 'federal-center-sw', 'lenfant-plaza', 'smithsonian', 'federal-triangle', 'metro-center', 'mcpherson-sq', 'farragut-west'],
    },
    {
      // Since June 2025 some Silver Line trains run to New Carrollton (WMATA rail map, Dec 2026).
      id: 'silver-new-carrollton', name: 'Silver Line', color: '#919D9D',
      stations: ['new-carrollton', 'landover', 'cheverly', 'deanwood', 'minnesota-ave', 'stadium-armory', 'potomac-ave', 'eastern-market', 'capitol-south', 'federal-center-sw', 'lenfant-plaza', 'smithsonian', 'federal-triangle', 'metro-center', 'mcpherson-sq', 'farragut-west'],
    },
    {
      id: 'green', name: 'Green Line', color: '#00B140',
      stations: ['navy-yard', 'waterfront', 'lenfant-plaza', 'archives', 'gallery-place', 'mt-vernon-sq', 'shaw-howard-u', 'u-street', 'columbia-heights'],
    },
    {
      id: 'yellow', name: 'Yellow Line', color: '#FFD100',
      stations: ['pentagon', 'lenfant-plaza', 'archives', 'gallery-place', 'mt-vernon-sq'],
    },
    {
      id: 'red', name: 'Red Line', color: '#BF0D3E',
      stations: ['farragut-north', 'metro-center', 'gallery-place', 'judiciary-sq', 'union-station', 'noma-gallaudet', 'rhode-island-ave'],
    },
  ],
}
