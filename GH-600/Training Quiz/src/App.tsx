import { useEffect, useMemo, useState } from 'react'
import { AnswerInput } from './AnswerInput'
import { answerInstructions, formatLabels, getProgressQuestions, isAnswerComplete, isAnswerCorrect, shuffleQuestionChoices } from './quizAnswers'
import { questions, type QuestionFormat, type QuizQuestion } from './questions'

type Progress = Record<string, boolean>

const progressKey = 'agentic-ai-developer-quiz-progress'
const certificationTitle = 'GitHub Certified: Agentic AI Developer (GH-600)'

function loadProgress(): Progress {
    try {
        const saved: unknown = JSON.parse(localStorage.getItem(progressKey) ?? '{}')
        if (typeof saved !== 'object' || saved === null || Array.isArray(saved)) return {}
        return Object.fromEntries(
            Object.entries(saved).filter((entry): entry is [string, boolean] => typeof entry[1] === 'boolean'),
        )
    } catch {
        return {}
    }
}

function QuestionTimer({ submittedAt }: { submittedAt: number | null }) {
    const [startedAt] = useState(() => performance.now())
    const [now, setNow] = useState(startedAt)

    useEffect(() => {
        if (submittedAt !== null) return
        const interval = window.setInterval(() => setNow(performance.now()), 250)
        return () => window.clearInterval(interval)
    }, [submittedAt])

    const seconds = Math.max(0, Math.floor(((submittedAt ?? now) - startedAt) / 1000))
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const time = `${hours ? `${hours}:` : ''}${String(minutes).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`

    return (
        <aside className="question-timer" role="timer" aria-label="Time spent on this question">
            <span>{submittedAt === null ? 'Time elapsed' : 'Time spent'}</span>
            <strong>{time}</strong>
        </aside>
    )
}

function App() {
    const [pageQuestions] = useState(() => questions.map((question) => shuffleQuestionChoices(question)))
    const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[] | null>(null)
    const [sessionLabel, setSessionLabel] = useState('')
    const [currentIndex, setCurrentIndex] = useState(0)
    const [selected, setSelected] = useState<number[]>([])
    const [submitted, setSubmitted] = useState(false)
    const [submittedAt, setSubmittedAt] = useState<number | null>(null)
    const [progress, setProgress] = useState<Progress>(loadProgress)

    useEffect(() => {
        try {
            localStorage.setItem(progressKey, JSON.stringify(progress))
        } catch {
            // The quiz remains usable if browser storage is unavailable or full.
        }
    }, [progress])

    const units = useMemo(() => [...new Set(pageQuestions.map((question) => question.sourceUrl))], [pageQuestions])
    const unitQuestions = sessionQuestions ?? []
    const question = unitQuestions[currentIndex]
    const completedCount = questions.filter((item) => progress[item.id]).length
    const incorrectQuestions = getProgressQuestions(pageQuestions, progress, 'incorrect')
    const unansweredQuestions = getProgressQuestions(pageQuestions, progress, 'unanswered')

    const clearSession = () => {
        setSessionQuestions(null)
        setSessionLabel('')
        setCurrentIndex(0)
        setSelected([])
        setSubmitted(false)
        setSubmittedAt(null)
    }

    const beginUnit = (unitUrl: string) => {
        setSessionQuestions(pageQuestions.filter((item) => item.sourceUrl === unitUrl))
        setSessionLabel('')
        setCurrentIndex(0)
        setSelected([])
        setSubmitted(false)
        setSubmittedAt(null)
    }

    const beginMixedPractice = () => {
        const shuffled = [...pageQuestions]
        for (let index = shuffled.length - 1; index > 0; index -= 1) {
            const randomIndex = Math.floor(Math.random() * (index + 1))
            const currentQuestion = shuffled[index]
            shuffled[index] = shuffled[randomIndex]
            shuffled[randomIndex] = currentQuestion
        }
        setSessionQuestions(shuffled)
        setSessionLabel('Mixed practice')
        setCurrentIndex(0)
        setSelected([])
        setSubmitted(false)
        setSubmittedAt(null)
    }

    const beginFormat = (format: QuestionFormat) => {
        setSessionQuestions(pageQuestions.filter((item) => item.format === format))
        setSessionLabel(formatLabels[format])
        setCurrentIndex(0)
        setSelected([])
        setSubmitted(false)
        setSubmittedAt(null)
    }

    const beginProgressPractice = (status: 'incorrect' | 'unanswered') => {
        const selectedQuestions = getProgressQuestions(pageQuestions, progress, status)
        if (selectedQuestions.length === 0) return
        setSessionQuestions(selectedQuestions)
        setSessionLabel(status === 'incorrect' ? 'Incorrect answers' : 'Unanswered questions')
        setCurrentIndex(0)
        setSelected([])
        setSubmitted(false)
        setSubmittedAt(null)
    }

    const returnToUnits = clearSession

    const nextQuestion = () => {
        if (currentIndex === unitQuestions.length - 1) {
            clearSession()
            return
        }
        setCurrentIndex((current) => current + 1)
        setSelected([])
        setSubmitted(false)
        setSubmittedAt(null)
    }

    const submit = () => {
        if (!question || submitted || !isAnswerComplete(question, selected)) return
        const correct = isAnswerCorrect(question, selected)
        setSubmittedAt(performance.now())
        setSubmitted(true)
        setProgress((current) => ({ ...current, [question.id]: correct }))
    }

    if (questions.length === 0) {
        return (
            <main className="page-shell">
                <section className="hero" aria-labelledby="page-title">
                    <p className="eyebrow">{certificationTitle}</p>
                    <h1 id="page-title">Practice as you learn.</h1>
                    <p className="lede">Your question bank is ready. Complete a Microsoft Learn unit, then bring its page here to add focused practice questions.</p>
                </section>
                <section className="empty-card" aria-labelledby="ready-title">
                    <span className="status-icon" aria-hidden="true">✦</span>
                    <div>
                        <h2 id="ready-title">Ready for your first unit</h2>
                        <p>Questions will use multiple selections where appropriate, explain every answer, and link back to the exact Learn page.</p>
                    </div>
                </section>
            </main>
        )
    }

    if (!sessionQuestions) {
        return (
            <main className="page-shell">
                <header className="quiz-header">
                    <div>
                        <p className="eyebrow">{certificationTitle}</p>
                        <h1>Choose your practice</h1>
                    </div>
                    <p className="progress" aria-label={`${completedCount} questions answered correctly`}>{completedCount} mastered</p>
                </header>
                <section className="practice-section unit-list" aria-labelledby="mixed-practice-title">
                    <h2 id="mixed-practice-title">Mixed practice</h2>
                    <button className="unit-button mixed-card" type="button" onClick={beginMixedPractice}>
                        <span className="unit-info"><strong>All questions</strong><small>{pageQuestions.length} questions across {units.length} units · Random order</small></span>
                        <span className="unit-arrow" aria-hidden="true">↗</span>
                    </button>
                </section>
                <section className="practice-section unit-list" aria-labelledby="progress-practice-title">
                    <h2 id="progress-practice-title">Practice by progress</h2>
                    <div className="progress-grid">
                        <button className="unit-button" type="button" disabled={incorrectQuestions.length === 0} onClick={() => beginProgressPractice('incorrect')}>
                            <span className="unit-info"><strong>Incorrect answers</strong><small>{incorrectQuestions.length} questions · Latest answer was incorrect</small></span>
                            <span className="unit-arrow" aria-hidden="true">↗</span>
                        </button>
                        <button className="unit-button" type="button" disabled={unansweredQuestions.length === 0} onClick={() => beginProgressPractice('unanswered')}>
                            <span className="unit-info"><strong>Unanswered questions</strong><small>{unansweredQuestions.length} questions · Not yet answered</small></span>
                            <span className="unit-arrow" aria-hidden="true">↗</span>
                        </button>
                    </div>
                </section>
                <section className="practice-section unit-picker" aria-labelledby="unit-practice-title">
                    <h2 id="unit-practice-title">Unit practice</h2>
                    {units.map((unitTitle, index) => {
                        const questionsInUnit = pageQuestions.filter((item) => item.sourceUrl === unitTitle)
                        const masteredInUnit = questionsInUnit.filter((item) => progress[item.id]).length
                        return (
                            <button className="unit-button" type="button" key={unitTitle} onClick={() => beginUnit(unitTitle)}>
                                <span className="unit-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                                <span className="unit-info"><strong>{questionsInUnit[0].unitTitle}</strong><small>{masteredInUnit}/{questionsInUnit.length} mastered · Practice now</small></span>
                                <span className="unit-arrow" aria-hidden="true">↗</span>
                            </button>
                        )
                    })}
                </section>
                <section className="practice-section format-picker" aria-labelledby="format-picker-title">
                    <h2 id="format-picker-title">Practice by question type</h2>
                    <div className="format-list">
                        {(Object.keys(formatLabels) as QuestionFormat[]).map((format) => {
                            const count = pageQuestions.filter((item) => item.format === format).length
                            return count > 0 && (
                                <button className="unit-button" type="button" key={format} onClick={() => beginFormat(format)}>
                                    <span className="unit-info"><strong>{formatLabels[format]}</strong><small>{count} {count === 1 ? 'question' : 'questions'} · Practice now</small></span>
                                    <span className="unit-arrow" aria-hidden="true">↗</span>
                                </button>
                            )
                        })}
                    </div>
                </section>
            </main>
        )
    }

    if (!question) return null

    const isCorrect = isAnswerCorrect(question, selected)
    const isLastQuestion = currentIndex === unitQuestions.length - 1

    return (
        <main className="page-shell">
            <header className="quiz-header">
                <div>
                    <p className="eyebrow">{certificationTitle}</p>
                    <h1>Learning check</h1>
                </div>
                <button className="text-button" type="button" onClick={returnToUnits}>All practice</button>
            </header>
            <div className="quiz-nav"><span>{sessionLabel ? `${sessionLabel} · ` : ''}{currentIndex + 1} / {unitQuestions.length}</span></div>
            <section className="question-card" aria-labelledby="question-title">
                <div className="question-meta">
                    <p className="unit-label">From: {question.unitTitle}</p>
                    <QuestionTimer key={question.id} submittedAt={submittedAt} />
                </div>
                <p className="question-count" id="question-instruction">{answerInstructions[question.format]}</p>
                <h2 id="question-title">{question.prompt}</h2>
                {question.artifact && <pre className="artifact"><code>{question.artifact}</code></pre>}
                <fieldset aria-labelledby="question-title" aria-describedby="question-instruction" disabled={submitted}>
                    <legend className="sr-only">Answer choices</legend>
                    <AnswerInput question={question} answer={selected} onChange={setSelected} disabled={submitted} />
                </fieldset>
                {!submitted ? (
                    <button className="primary-button" type="button" onClick={submit} disabled={!isAnswerComplete(question, selected)}>Check answer</button>
                ) : (
                    <div className={`feedback ${isCorrect ? 'correct' : 'incorrect'}`} role="status">
                        <p className="feedback-title">{isCorrect ? 'Correct — nice work.' : 'Not quite — review this point.'}</p>
                        {question.rows ? <ul>{question.rows.map((row, index) => <li key={index}><strong>{row}: </strong>{question.choices[question.correctChoiceIndexes[index]]}</li>)}</ul>
                            : question.format === 'ordering' ? <ol>{question.correctChoiceIndexes.map((index) => <li key={index}>{question.choices[index]}</li>)}</ol>
                                : <p><strong>Correct: {question.correctChoiceIndexes.map((index) => question.choices[index]).join('; ')}</strong></p>}
                        <p>{question.explanation}</p>
                        <a href={question.sourceUrl} target="_blank" rel="noreferrer">Review this unit on Microsoft Learn ↗</a>
                        <button className="secondary-button" type="button" onClick={nextQuestion}>{isLastQuestion ? 'Choose another unit' : 'Next question'}</button>
                    </div>
                )}
            </section>
        </main>
    )
}

export default App
