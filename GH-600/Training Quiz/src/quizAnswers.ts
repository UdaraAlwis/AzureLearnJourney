import type { QuizQuestion } from './questions'

export const formatLabels: Record<QuizQuestion['format'], string> = {
    'single-select': 'Single choice',
    'multiple-select': 'Multiple choice',
    'true-false': 'True / false',
    ordering: 'Ordering',
    matching: 'Matching',
    dropdown: 'Dropdown completion',
    'yes-no': 'Yes / no grid',
    'hot-area': 'Code / workflow hot area',
}

export const answerInstructions: Record<QuizQuestion['format'], string> = {
    'single-select': 'Select one answer',
    'multiple-select': 'Select all that apply',
    'true-false': 'Choose true or false',
    ordering: 'Arrange all steps in order',
    matching: 'Match each row to an option',
    dropdown: 'Choose an option for each row',
    'yes-no': 'Choose yes or no for each statement',
    'hot-area': 'Select the relevant line',
}

const positionalFormats = new Set(['ordering', 'matching', 'dropdown', 'yes-no'])

export function isPositional(question: QuizQuestion): boolean {
    return positionalFormats.has(question.format)
}

export function getProgressQuestions(questions: QuizQuestion[], progress: Record<string, boolean>, status: 'incorrect' | 'unanswered'): QuizQuestion[] {
    return questions.filter((question) => status === 'incorrect'
        ? progress[question.id] === false
        : progress[question.id] === undefined)
}

export function shuffleQuestionChoices(question: QuizQuestion, random = Math.random): QuizQuestion {
    if (['true-false', 'yes-no', 'hot-area'].includes(question.format) || question.choices.length < 2) return question

    const shuffled = question.choices.map((choice, originalIndex) => ({ choice, originalIndex }))
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
        const randomIndex = Math.floor(random() * (index + 1))
        const current = shuffled[index]
        shuffled[index] = shuffled[randomIndex]
        shuffled[randomIndex] = current
    }

    if (shuffled.every((item, index) => item.originalIndex === index)) {
        const first = shuffled[0]
        shuffled[0] = shuffled[1]
        shuffled[1] = first
    }

    const newIndexByOriginal = new Map(shuffled.map((item, index) => [item.originalIndex, index]))
    return {
        ...question,
        choices: shuffled.map((item) => item.choice),
        correctChoiceIndexes: question.correctChoiceIndexes.map((index) => newIndexByOriginal.get(index)!),
    }
}

export function isAnswerComplete(question: QuizQuestion, answer: number[]): boolean {
    const isValidChoice = (choice: number) => Number.isInteger(choice)
        && choice >= 0
        && choice < question.choices.length

    if (question.format === 'ordering') {
        return answer.length === question.choices.length
            && answer.every(isValidChoice)
            && new Set(answer).size === question.choices.length
    }

    if (question.rows) {
        return question.rows.length > 0
            && answer.length === question.rows.length
            && answer.every(isValidChoice)
    }

    return answer.length > 0
        && answer.every(isValidChoice)
        && (question.format === 'multiple-select' || answer.length === 1)
        && new Set(answer).size === answer.length
}

export function isAnswerCorrect(question: QuizQuestion, answer: number[]): boolean {
    if (!isAnswerComplete(question, answer) || answer.length !== question.correctChoiceIndexes.length) return false

    if (isPositional(question)) {
        return answer.every((choice, index) => choice === question.correctChoiceIndexes[index])
    }

    return answer.length === question.correctChoiceIndexes.length
        && answer.every((choice) => question.correctChoiceIndexes.includes(choice))
}