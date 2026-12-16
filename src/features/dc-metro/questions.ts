import type { Question } from '../../core/quiz'

/** SAMPLE: two questions to exercise the engine. Step 3 writes the full ten. */
export const questions: Question[] = [
  {
    id: 'annapolis-to-uline',
    difficulty: 'medium',
    from: {
      concrete: 'New Carrollton station, driving in from Annapolis',
      abstract: 'the end of the line closest to Annapolis',
      stations: ['new-carrollton'],
    },
    to: {
      concrete: 'the Uline Arena, 3rd St & M St NE',
      abstract: 'the arena where the Beatles played their first U.S. concert',
      stations: ['noma-gallaudet'],
      coord: [-77.0026, 38.9058],
    },
  },
  {
    id: 'u-street-to-eastern-market',
    difficulty: 'medium',
    from: {
      concrete: 'the corner of 14th St and U St NW',
      abstract: 'the heart of the U Street jazz corridor',
      stations: ['u-street'],
    },
    to: {
      concrete: 'Eastern Market, 7th St SE',
      abstract: 'a big outdoor market',
      stations: ['eastern-market'],
      coord: [-76.9965, 38.8865],
    },
  },
]
