import { useState, useEffect, useRef } from 'react'

const questions = [
  {
    id: 1,
    question: '¿Cuál es tu experiencia en el mar?',
    options: [
      { text: 'Es mi primera vez. Solo he visto el mar desde la superficie.', scores: { scuba: 3, openwater: 1, junior: 0, scubadiver: 1 } },
      { text: 'He probado el buceo antes y quiero mi certificación.', scores: { scuba: 1, openwater: 2, junior: 0, scubadiver: 2 } },
      { text: 'Ya soy buzo certificado, pero busco que mi hijo/a (10-14 años) bucee conmigo.', scores: { scuba: 0, openwater: 0, junior: 3, scubadiver: 0 } },
      { text: 'He buceado antes, no tengo certificación y mi agenda es muy apretada.', scores: { scuba: 0, openwater: 1, junior: 0, scubadiver: 3 } },
    ]
  },
  {
    id: 2,
    question: '¿Qué buscas encontrar después inmersión?',
    options: [
      { text: 'Una experiencia épica de un solo día para tachar de mi lista de deseos.', scores: { scuba: 3, openwater: 0, junior: 0, scubadiver: 0 } },
      { text: 'Quiero poder bucear en cualquier parte del mundo.', scores: { scuba: 0, openwater: 3, junior: 0, scubadiver: 1 } },
      { text: 'Quiero compartir la pasión del buceo con mi familia.', scores: { scuba: 1, openwater: 0, junior: 3, scubadiver: 0 } },
      { text: 'Quiero certificarme pronto y responsablemente para poder bucear en mis próximas vacaciones.', scores: { scuba: 0, openwater: 1, junior: 0, scubadiver: 3 } },
    ]
  },
  {
    id: 3,
    question: '¿Quién va a bucear?',
    options: [
      { text: 'Yo (o quizá acompañantes).', scores: { scuba: 2, openwater: 1, junior: 0, scubadiver: 1 } },
      { text: 'Yo (u otro adulto), comprometido con un entrenamiento completo de 4 días.', scores: { scuba: 0, openwater: 3, junior: 0, scubadiver: 1 } },
      { text: 'Un joven explorador de entre 10 y 14 años.', scores: { scuba: 0, openwater: 0, junior: 3, scubadiver: 0 } },
      { text: 'Un adulto que necesita una certificación oficial pero eficiente en tiempo.', scores: { scuba: 0, openwater: 0, junior: 0, scubadiver: 3 } },
    ]
  },
  {
    id: 4,
    question: '¿De cuánto tiempo dispones para bucear?',
    options: [
      { text: 'Solo una mañana (aproximadamente 6 horas).', scores: { scuba: 3, openwater: 0, junior: 0, scubadiver: 0 } },
      { text: 'Estoy listo para invertir 4 días en mi formación profesional.', scores: { scuba: 0, openwater: 3, junior: 1, scubadiver: 0 } },
      { text: 'Tenemos disponibilidad para un curso adaptado al ritmo de un menor.', scores: { scuba: 0, openwater: 0, junior: 3, scubadiver: 0 } },
      { text: 'Tengo 2 días intensivos para lograr mi meta.', scores: { scuba: 0, openwater: 0, junior: 0, scubadiver: 3 } },
    ]
  },
  {
    id: 5,
    question: '¿Cómo defines tu inversión para este proyecto?',
    options: [
      { text: 'Quiero algo accesible ($2,350 MXN) para probar si el buceo es para mí.', scores: { scuba: 3, openwater: 0, junior: 0, scubadiver: 0 } },
      { text: 'Estoy listo para la inversión completa de formación internacional ($9,900 MXN).', scores: { scuba: 0, openwater: 3, junior: 0, scubadiver: 0 } },
      { text: 'Quiero celebrar una ocasión especial bajo el agua ($2,500 MXN).', scores: { scuba: 0, openwater: 0, junior: 3, scubadiver: 0 } },
      { text: 'Busco un punto medio entre costo, tiempo y certificación oficial ($8,500 MXN).', scores: { scuba: 0, openwater: 0, junior: 0, scubadiver: 3 } },
    ]
  },
]

const results = {
  scuba: {
    title: 'Iniciación al buceo',
    price: '$2,350 MXN',
    level: 'Principiante',
    match: 95,
    description: '¡Tu primera inmersión te espera! Vive la experiencia de respirar bajo el agua por primera vez. Una mañana inolvidable en el Sistema Arrecifal Veracruzano.',
    highlights: ['Sin experiencia necesaria', 'Solo una mañana (~6 horas)', 'Equipo completo incluido', 'Fotografías / video bajo el agua'],
    color: 'from-carly-400 to-carly-600'
  },
  junior: {
    title: 'Paquete cumpleañero',
    price: '$2,500 MXN',
    level: 'Principiante',
    match: 92,
    description: 'Celebra una ocasión especial bajo el agua con una experiencia divertida, segura y llena de recuerdos.',
    highlights: ['Buceo y snorkel', 'Cartel de cumpleaños', 'Pastel con velita de buzo / buza', 'Fotografías y video'],
    color: 'from-coral to-coral-deep'
  },
  openwater: {
    title: 'Open Water Diver',
    price: '$9,900 MXN',
    level: 'Principiante',
    match: 88,
    description: 'Tu paso hacia la certificación internacional completa. Desbloquea el acceso a bucear hasta 18 metros en cualquier parte del mundo, de por vida.',
    highlights: ['5 clases teóricas en línea', '4 días de buceo en mar', 'Fotografías y videos', 'Certificación y trámites'],
    color: 'from-carly-500 to-carly-navy'
  },
  scubadiver: {
    title: 'Open Water Diver',
    price: '$8,500 MXN',
    level: 'Principiante',
    match: 90,
    description: 'Obtén tu certificación con un programa que combina clases teóricas, buceo en alberca y prácticas en el Sistema Arrecifal Veracruzano.',
    highlights: ['5 clases teóricas en línea', '2 días de mar y 2 de alberca', 'Fotografías y videos', 'Certificación y trámites'],
    color: 'from-carly-300 to-carly-500'
  }
}

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [scores, setScores] = useState({ scuba: 0, junior: 0, openwater: 0, scubadiver: 0 })
  const [showResult, setShowResult] = useState(false)
  const [selectedOption, setSelectedOption] = useState(null)
  const [quizStarted, setQuizStarted] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('active'); obs.unobserve(el) } },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const handleAnswer = (option) => {
    setSelectedOption(option)
    
    setTimeout(() => {
      const newScores = { ...scores }
      Object.keys(option.scores).forEach(key => {
        newScores[key] += option.scores[key]
      })
      setScores(newScores)
      setSelectedOption(null)

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
      } else {
        setShowResult(true)
      }
    }, 800)
  }

  const getResult = () => {
    const maxScore = Math.max(...Object.values(scores))
    if (scores.scuba === maxScore) return 'scuba'
    if (scores.junior === maxScore) return 'junior'
    if (scores.scubadiver === maxScore) return 'scubadiver'
    return 'openwater'
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setScores({ scuba: 0, junior: 0, openwater: 0, scubadiver: 0 })
    setShowResult(false)
    setSelectedOption(null)
    setQuizStarted(true)
  }

  const result = getResult()
  const resultData = results[result]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <section id="quiz" className="py-14 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 relative overflow-hidden bg-carly-50">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-carly-200/40 rounded-full blur-[150px] pointer-events-none" />

      <div ref={ref} className="max-w-3xl mx-auto relative z-10 reveal">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12 px-2">
          <span className="kicker text-2xl">Ayúdame a elegir</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-ink mt-1 mb-3">Descubre tu experiencia ideal</h2>
          <p className="text-ink/60 text-sm sm:text-base md:text-lg">Responde 5 preguntas y te recomendaremos la inmersión perfecta para ti.</p>
        </div>

        {/* Quiz Card */}
        <div className="bg-white rounded-blob p-5 sm:p-6 md:p-8 lg:p-12 ring-1 ring-carly-100 shadow-sticker-lg">
          {!quizStarted ? (
            /* Welcome Screen */
            <div className="text-center py-4 sm:py-8">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-carly-100 flex items-center justify-center">
                <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-carly-500">
                  <path d="M2 12h20"/><path d="M12 2v20"/><path d="m4.93 4.93 14.14 14.14"/><path d="m4.93 19.07 14.14-14.14"/><circle cx="12" cy="12" r="3"/>
                </svg>
              </div>
              <h3 className="font-display font-semibold text-2xl text-ink mb-3">¿Listo para bucear?</h3>
              <p className="text-ink/60 mb-8 max-w-md mx-auto text-sm sm:text-base">
                En menos de 2 minutos analizamos tu experiencia, objetivos y preferencias para encontrar la experiencia de buceo perfecta para ti.
              </p>
              <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8">
                <div className="bg-carly-50 ring-1 ring-carly-100 px-4 py-2 rounded-full text-sm text-ink/70"><span className="text-coral">⏱</span> 2 minutos</div>
                <div className="bg-carly-50 ring-1 ring-carly-100 px-4 py-2 rounded-full text-sm text-ink/70"><span className="text-coral">📋</span> 5 preguntas</div>
                <div className="bg-carly-50 ring-1 ring-carly-100 px-4 py-2 rounded-full text-sm text-ink/70"><span className="text-coral">🎯</span> Recomendación precisa</div>
              </div>
              <button
                onClick={() => setQuizStarted(true)}
                className="group inline-flex items-center justify-center gap-2 px-10 py-4 text-base font-display font-semibold text-white bg-coral rounded-full shadow-sticker hover:bg-coral-deep hover:-translate-y-0.5 transition-all"
              >
                Comenzar test
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1">
                  <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                </svg>
              </button>
            </div>
          ) : showResult ? (
            /* Result Screen */
            <div className="text-center py-4">
              <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br ${resultData.color} mb-6 shadow-sticker`}>
                <span className="font-display text-3xl font-bold text-white">{resultData.match}%</span>
              </div>

              <div className="mb-3"><span className="kicker text-xl">Tu mejor opción</span></div>

              <h3 className="font-display font-semibold text-2xl md:text-3xl text-ink mb-2">{resultData.title}</h3>
              <div className="flex items-center justify-center gap-3 mb-6">
                <span className="font-display text-xl md:text-2xl font-bold text-carly-500">{resultData.price}</span>
                <span className="text-ink/30">•</span>
                <span className="text-ink/50 text-sm sm:text-base">{resultData.level}</span>
              </div>

              <p className="text-ink/70 mb-8 max-w-lg mx-auto text-sm sm:text-base px-2">{resultData.description}</p>

              <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-8 text-left">
                {resultData.highlights.map((highlight, i) => (
                  <div key={i} className="bg-carly-50 ring-1 ring-carly-100 p-3 rounded-xl flex items-start gap-2">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-carly-500 shrink-0 mt-0.5"><path d="M20 6 9 17l-5-5"/></svg>
                    <p className="text-[11px] sm:text-xs text-ink/75">{highlight}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:gap-4 justify-center">
                <button
                  onClick={() => document.getElementById('booking').scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-3 bg-coral text-white font-display font-semibold rounded-full shadow-sticker hover:bg-coral-deep transition-all text-sm sm:text-base"
                >
                  Reservar ahora
                </button>
                <button
                  onClick={resetQuiz}
                  className="px-8 py-3 bg-white text-ink/70 font-semibold rounded-full ring-2 ring-carly-100 hover:ring-carly-300 transition-all text-sm sm:text-base"
                >
                  Hacer el test de nuevo
                </button>
              </div>
            </div>
          ) : (
            /* Question Screen */
            <>
              {/* Progress */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs sm:text-sm text-ink/50">Pregunta {currentQuestion + 1} de {questions.length}</span>
                  <span className="text-xs sm:text-sm text-carly-500 font-display font-semibold">{Math.round(progress)}%</span>
                </div>
                <div className="w-full h-2.5 bg-carly-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-carly-400 to-carly-600 transition-all duration-500 rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Question */}
              <h3 className="font-display font-semibold text-lg sm:text-xl lg:text-2xl text-ink mb-8 text-center px-2">
                {questions[currentQuestion].question}
              </h3>

              {/* Options */}
              <div className="space-y-2 sm:space-y-3">
                {questions[currentQuestion].options.map((option, i) => (
                  <button
                    key={i}
                    onClick={() => handleAnswer(option)}
                    disabled={selectedOption !== null}
                    className={`w-full p-3 sm:p-4 text-left rounded-2xl border transition-all duration-300 ${
                      selectedOption === option
                        ? 'bg-carly-50 border-carly-400 scale-[1.02]'
                        : 'bg-white border-carly-100 hover:border-carly-300 hover:bg-carly-50/60'
                    } ${selectedOption !== null && selectedOption !== option ? 'opacity-50' : ''}`}
                  >
                    <span className="flex items-center gap-3">
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-display font-bold transition-colors shrink-0 ${
                        selectedOption === option ? 'bg-carly-500 text-white' : 'bg-carly-100 text-carly-600'
                      }`}>
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className="text-xs sm:text-sm text-ink/80">{option.text}</span>
                    </span>
                  </button>
                ))}
              </div>

              {/* Navigation dots */}
              <div className="flex justify-center gap-2 mt-8">
                {questions.map((_, i) => (
                  <div
                    key={i}
                    className={`h-2 rounded-full transition-all ${
                      i === currentQuestion ? 'w-7 bg-carly-500' : i < currentQuestion ? 'w-2 bg-carly-300' : 'w-2 bg-carly-100'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Trust indicators */}
        {!showResult && quizStarted && (
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8 mt-8 text-xs sm:text-sm text-ink/45">
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-carly-500">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>
              </svg>
              Respuestas privadas
            </div>
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-carly-500">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              Menos de 2 min
            </div>
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-carly-500">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
              </svg>
              +2,000 buzos
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
