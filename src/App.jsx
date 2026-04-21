import { useState, useCallback, useEffect } from 'react'
import scalesData from './scales.json'
import './App.css'

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function buildSession() {
  const cards = []
  for (const scale of scalesData) {
    if (scale.articulation === 'Legato or Staccato') {
      cards.push({ ...scale, articulation: 'Legato' })
      cards.push({ ...scale, articulation: 'Staccato' })
    } else {
      cards.push({ ...scale })
    }
  }
  return shuffle(cards)
}

function ScaleCard({ scale, index, total, onNext }) {
  const title = scale.form
    ? `${scale.scale} (${scale.form})`
    : scale.scale

  return (
    <div className="card">
      <div className="card-inner">
        <span className="category-badge">{scale.category}</span>
        <h1 className="scale-title">{title}</h1>
        <span className="articulation-pill">{scale.articulation}</span>

        <div className="details">
          <div className="detail-row">
            <span className="label">Octaves</span>
            <span className="value">{scale.octaves}</span>
          </div>
          <div className="detail-row">
            <span className="label">Hands</span>
            <span className="value">{scale.hands}</span>
          </div>
          {scale.notes && (
            <div className="detail-row">
              <span className="label">Notes</span>
              <span className="value">{scale.notes}</span>
            </div>
          )}
        </div>

        <div className="actions">
          <button className="btn-next" onClick={onNext}>
            {index < total - 1 ? 'Next Scale' : 'Finish'}
          </button>
        </div>

        <p className="keyboard-hint">or press <kbd>Space</kbd></p>
      </div>

      <div className="progress-area">
        <div className="progress-bar-container">
          <div
            className="progress-bar-fill"
            style={{ width: `${((index + 1) / total) * 100}%` }}
          />
        </div>
        <p className="progress-text">
          {index + 1} of {total}
        </p>
      </div>
    </div>
  )
}

function CompletionScreen({ total, onReset }) {
  return (
    <div className="card completion">
      <div className="card-inner">
        <div className="completion-check">&#10003;</div>
        <h1 className="scale-title">Session Complete</h1>
        <p className="completion-message">
          You&rsquo;ve worked through all {total} scales.
        </p>
        <div className="actions">
          <button className="btn-next" onClick={onReset}>
            Start Again
          </button>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [session, setSession] = useState(() => buildSession())
  const [currentIndex, setCurrentIndex] = useState(0)
  const [finished, setFinished] = useState(false)

  const handleNext = useCallback(() => {
    if (currentIndex < session.length - 1) {
      setCurrentIndex(i => i + 1)
    } else {
      setFinished(true)
    }
  }, [currentIndex, session.length])

  const handleReset = useCallback(() => {
    setSession(buildSession())
    setCurrentIndex(0)
    setFinished(false)
  }, [])

  useEffect(() => {
    function onKeyDown(e) {
      if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault()
        if (finished) {
          handleReset()
        } else {
          handleNext()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [finished, handleNext, handleReset])

  return (
    <div className="app">
      <header>
        <h2 className="app-title">Scale Practice</h2>
        {!finished && (
          <button className="btn-reset" onClick={handleReset}>
            Reset
          </button>
        )}
      </header>

      {finished ? (
        <CompletionScreen total={session.length} onReset={handleReset} />
      ) : (
        <ScaleCard
          key={`${session[currentIndex].id}-${session[currentIndex].articulation}-${currentIndex}`}
          scale={session[currentIndex]}
          index={currentIndex}
          total={session.length}
          onNext={handleNext}
        />
      )}
    </div>
  )
}
