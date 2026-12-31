import assert from 'node:assert/strict'
import { test } from 'node:test'
import { questions } from '../src/questions.ts'
import { getProgressQuestions, isAnswerComplete, isAnswerCorrect, isPositional, shuffleQuestionChoices } from '../src/quizAnswers.ts'

const supportedFormats = ['single-select', 'multiple-select', 'true-false', 'ordering', 'matching', 'dropdown', 'yes-no', 'hot-area']
const allowedSources = new Set([
    'https://learn.microsoft.com/en-us/training/modules/foundations-agentic-ai/2-define-agentic-ai',
    'https://learn.microsoft.com/en-us/training/modules/foundations-agentic-ai/3-explain-agent-lifecycle-plan-act-evaluate',
    'https://learn.microsoft.com/en-us/training/modules/foundations-agentic-ai/4-describe-github-system-record-control-plane',
    'https://learn.microsoft.com/en-us/training/modules/foundations-agentic-ai/5-identify-risks-traceability',
])

test('bank preserves existing IDs and includes all supported formats', () => {
    const originalIds = [
        ...Array.from({ length: 5 }, (_, index) => `define-agentic-ai-${index + 1}`),
        ...Array.from({ length: 5 }, (_, index) => `agent-lifecycle-${index + 1}`),
    ]
    const ids = questions.map((question) => question.id)
    assert.equal(new Set(ids).size, ids.length)
    for (const id of originalIds) assert.ok(ids.includes(id), id)
    assert.deepEqual([...new Set(questions.map((question) => question.format))].sort(), [...supportedFormats].sort())
    assert.equal(questions.length, 27)
})

test('responsibility and traceability questions preserve reviewed keys and exact source URL', () => {
    const sourceUrl = 'https://learn.microsoft.com/en-us/training/modules/foundations-agentic-ai/5-identify-risks-traceability'
    const expectedAnswers = {
        'agent-risks-traceability-1': [1],
        'agent-risks-traceability-2': [0, 1, 2],
        'agent-risks-traceability-3': [0, 1, 2, 3],
        'agent-risks-traceability-4': [0, 1, 2, 3],
        'agent-risks-traceability-5': [1],
        'agent-risks-traceability-6': [1, 0, 1],
    }
    for (const [id, expected] of Object.entries(expectedAnswers)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.equal(question.sourceUrl, sourceUrl, id)
        assert.deepEqual(question.correctChoiceIndexes, expected, id)
    }
})

test('system-of-record questions preserve reviewed answer keys and exact source URL', () => {
    const sourceUrl = 'https://learn.microsoft.com/en-us/training/modules/foundations-agentic-ai/4-describe-github-system-record-control-plane'
    const expectedAnswers = {
        'github-control-plane-1': [0, 1, 2],
        'github-control-plane-2': [0, 1, 2],
        'github-control-plane-3': [0],
        'github-control-plane-4': [1],
        'github-control-plane-5': [0],
        'github-control-plane-6': [0, 1, 0],
    }
    for (const [id, expected] of Object.entries(expectedAnswers)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.equal(question.sourceUrl, sourceUrl, id)
        assert.deepEqual(question.correctChoiceIndexes, expected, id)
    }
})

test('all questions have valid keys and exact completed-unit URLs', () => {
    for (const question of questions) {
        assert.ok(allowedSources.has(question.sourceUrl), question.id)
        assert.ok(isAnswerComplete(question, question.correctChoiceIndexes), question.id)
        assert.ok(isAnswerCorrect(question, question.correctChoiceIndexes), question.id)
        assert.equal(isAnswerComplete(question, []), false, question.id)
        assert.ok(question.correctChoiceIndexes.every((choice) => Number.isInteger(choice)
            && choice >= 0 && choice < question.choices.length), question.id)
        if (question.rows) assert.equal(question.rows.length, question.correctChoiceIndexes.length, question.id)
        if (question.format === 'ordering') assert.equal(question.correctChoiceIndexes.length, question.choices.length, question.id)
    }
})

test('ordering grades sequence and requires every distinct step', () => {
    const question = questions.find((item) => item.format === 'ordering')
    assert.ok(question)
    assert.equal(isAnswerCorrect(question, [...question.correctChoiceIndexes].reverse()), false)
    assert.equal(isAnswerComplete(question, question.choices.map(() => 0)), false)
})

test('row formats require an answer for each row and grade rows positionally', () => {
    for (const question of questions.filter((item) => ['matching', 'dropdown', 'yes-no'].includes(item.format))) {
        assert.ok(isPositional(question), question.id)
        assert.equal(isAnswerComplete(question, question.correctChoiceIndexes.slice(1)), false, question.id)
        const wrong = [...question.correctChoiceIndexes]
        wrong[0] = (wrong[0] + 1) % question.choices.length
        assert.equal(isAnswerCorrect(question, wrong), false, question.id)
    }
})

test('multiple choice grades as an exact set, independent of selection order', () => {
    const question = questions.find((item) => item.format === 'multiple-select' && item.correctChoiceIndexes.length > 1)
    assert.ok(question)
    assert.equal(isAnswerCorrect(question, [...question.correctChoiceIndexes].reverse()), true)
    assert.equal(isAnswerCorrect(question, question.correctChoiceIndexes.slice(1)), false)
})

test('progress practice selects incorrect and unanswered questions without mixing their states', () => {
    const [incorrect, mastered, unanswered] = questions
    const sample = [incorrect, mastered, unanswered]
    const progress = { [incorrect.id]: false, [mastered.id]: true }
    assert.deepEqual(getProgressQuestions(sample, progress, 'incorrect'), [incorrect])
    assert.deepEqual(getProgressQuestions(sample, progress, 'unanswered'), [unanswered])
})

test('choice randomization remaps answer keys and preserves semantic choice order', () => {
    for (const question of questions) {
        const originalChoices = [...question.choices]
        const originalAnswer = [...question.correctChoiceIndexes]
        const shuffled = shuffleQuestionChoices(question, () => 0.999999)
        assert.deepEqual(question.choices, originalChoices, question.id)
        assert.deepEqual(question.correctChoiceIndexes, originalAnswer, question.id)
        assert.equal(isAnswerCorrect(shuffled, shuffled.correctChoiceIndexes), true, question.id)

        if (['true-false', 'yes-no', 'hot-area'].includes(question.format)) {
            assert.strictEqual(shuffled, question, question.id)
        } else if (question.choices.length > 1) {
            assert.notDeepEqual(shuffled.choices, originalChoices, question.id)
        }
    }
})