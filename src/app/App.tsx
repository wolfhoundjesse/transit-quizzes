import { useState } from 'react'
import { CityMap } from '../core/map/CityMap'
import { checkAnswer, promptFor, type AnswerCheck } from '../core/quiz'
import { cities } from './cities'

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`

export function App() {
  const [city, setCity] = useState(cities[0])
  const [index, setIndex] = useState(0)
  const [clicks, setClicks] = useState<string[]>([])
  const [result, setResult] = useState<AnswerCheck | null>(null)

  const question = city.questions[index]
  const prompt = question ? promptFor(question) : null
  const reset = () => {
    setClicks([])
    setResult(null)
  }

  return (
    <div className="app" style={{ fontFamily: city.theme.fontFamily, color: city.theme.colors.text }}>
      <header>
        <h1>Ride the {city.systemName}</h1>
        <nav>
          {cities.map((c) => (
            <button
              key={c.slug}
              aria-pressed={c.slug === city.slug}
              onClick={() => {
                setCity(c)
                setIndex(0)
                reset()
              }}
            >
              {c.city}
            </button>
          ))}
        </nav>
      </header>
      <main>
        <CityMap
          city={city}
          selected={clicks}
          onStationClick={(id) => {
            setResult(null)
            setClicks((c) => (c[c.length - 1] === id ? c.slice(0, -1) : [...c, id]))
          }}
        />
        <aside>
          {prompt ? (
            <>
              <p className="eyebrow">
                Question {index + 1} of {city.questions.length} · {question.difficulty}
              </p>
              <p className="prompt">
                You're at {prompt.from}. Get to {prompt.to}.
              </p>
              <p className="hint">Click your starting station, each station where you change {city.lineWord}s, then your last station.</p>
              <ol className="clicks">
                {clicks.map((id) => (
                  <li key={id}>{city.network.stations[id]?.name}</li>
                ))}
              </ol>
              <div className="actions">
                <button disabled={clicks.length < 2} onClick={() => setResult(checkAnswer(city.network, question, clicks))}>
                  Check my route
                </button>
                <button onClick={reset}>Clear</button>
                <button
                  disabled={index + 1 >= city.questions.length}
                  onClick={() => {
                    setIndex(index + 1)
                    reset()
                  }}
                >
                  Next
                </button>
              </div>
              {result && (
                <p className={result.correct ? 'result ok' : 'result no'}>
                  {result.correct ? (
                    <>
                      Yes! {plural(result.route.transfers, 'transfer')}, {plural(result.stops, 'stop')}.
                      {result.alternatives.map((alt) => (
                        <span key={alt.clicks.join()} className="alt">
                          {' '}Also works: via {alt.clicks.slice(1, -1).map((id) => city.network.stations[id]?.name).join(' and ') || 'no transfers'},{' '}
                          {plural(alt.transfers, 'transfer')} and {plural(alt.stops, 'stop')}
                          {alt.bestFor.includes('fewest-stops') ? ' (fewer stops)' : ' (fewer transfers)'}.
                        </span>
                      ))}
                    </>
                  ) : (
                    result.reason
                  )}
                </p>
              )}
            </>
          ) : (
            <p>The {city.systemName} quiz is coming soon.</p>
          )}
        </aside>
      </main>
    </div>
  )
}
