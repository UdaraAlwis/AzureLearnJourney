import assert from 'node:assert/strict'
import { test } from 'node:test'
import { questions } from '../src/questions.ts'
import { getProgressQuestions, isAnswerComplete, isAnswerCorrect, isPositional, shuffleQuestionChoices } from '../src/quizAnswers.ts'

test('bank has unique IDs, valid answer keys and exact completed-unit URLs', () => {
    assert.equal(new Set(questions.map((question) => question.id)).size, questions.length)
    for (const question of questions) {
        assert.ok(isAnswerCorrect(question, question.correctChoiceIndexes), question.id)
        assert.equal(isAnswerComplete(question, []), false, question.id)
        assert.match(question.unitUrl, /^https:\/\/learn\.microsoft\.com\/en-us\/training\/modules\/[^/]+\/[^/]+$/)
        assert.ok(question.correctChoiceIndexes.every((choice) => Number.isInteger(choice) && choice >= 0 && choice < question.choices.length), question.id)
        if (question.rows) assert.equal(question.rows.length, question.correctChoiceIndexes.length, question.id)
        if (question.format === 'ordering') assert.equal(question.correctChoiceIndexes.length, question.choices.length, question.id)
    }
})

test('progress practice selects latest incorrect and unanswered questions', () => {
    const [incorrect, correct, unanswered] = questions
    const sample = [incorrect, correct, unanswered]
    const progress = { [incorrect.id]: false, [correct.id]: true, 'unknown-question': false }
    assert.deepEqual(getProgressQuestions(sample, progress, 'incorrect'), [incorrect])
    assert.deepEqual(getProgressQuestions(sample, progress, 'unanswered'), [unanswered])
    progress[incorrect.id] = true
    progress[unanswered.id] = false
    assert.deepEqual(getProgressQuestions(sample, progress, 'incorrect'), [unanswered])
    assert.deepEqual(getProgressQuestions(sample, progress, 'unanswered'), [])
})

test('all supported formats have original practice content', () => {
    assert.deepEqual([...new Set(questions.map((question) => question.format))].sort(),
        ['single-select', 'multiple-select', 'true-false', 'ordering', 'matching', 'dropdown', 'yes-no', 'hot-area'].sort())
})

test('positional answers reject incomplete, unanswered and wrong positions', () => {
    for (const question of questions.filter(isPositional)) {
        assert.equal(isAnswerComplete(question, question.correctChoiceIndexes.slice(1)), false, question.id)
        const unanswered = [...question.correctChoiceIndexes]
        unanswered[0] = -1
        assert.equal(isAnswerComplete(question, unanswered), false, question.id)
        const wrong = [...question.correctChoiceIndexes]
        wrong[0] = (wrong[0] + 1) % question.choices.length
        assert.equal(isAnswerCorrect(question, wrong), false, question.id)
    }
})

test('ordering uses sequence, not set equality, and rejects duplicate steps', () => {
    const question = questions.find((item) => item.format === 'ordering')
    assert.equal(isAnswerCorrect(question, [...question.correctChoiceIndexes].reverse()), false)
    assert.equal(isAnswerComplete(question, question.choices.map(() => 0)), false)
})

test('matching permits reused options and yes/no grades every row', () => {
    const question = { format: 'matching', choices: ['A', 'B'], rows: ['Task 1', 'Task 2'], correctChoiceIndexes: [1, 1] }
    assert.equal(isAnswerCorrect(question, [1, 1]), true)
    assert.equal(isAnswerCorrect({ ...question, format: 'yes-no' }, [1, 0]), false)
})

test('legacy multi-select is order-independent but requires the exact set', () => {
    const question = questions.find((item) => item.format === 'multiple-select' && item.correctChoiceIndexes.length > 1)
    assert.equal(isAnswerCorrect(question, [...question.correctChoiceIndexes].reverse()), true)
    assert.equal(isAnswerCorrect(question, question.correctChoiceIndexes.slice(1)), false)
    assert.equal(isAnswerCorrect(question, question.correctChoiceIndexes.map(() => question.correctChoiceIndexes[0])), false)
})

test('shuffled display choices retain correct grading and protect semantic formats', () => {
    for (const question of questions) {
        const originalChoices = [...question.choices]
        const originalCorrect = [...question.correctChoiceIndexes]
        const shuffled = shuffleQuestionChoices(question, () => 0.999999)

        assert.deepEqual(question.choices, originalChoices, question.id)
        assert.deepEqual(question.correctChoiceIndexes, originalCorrect, question.id)
        assert.equal(isAnswerCorrect(shuffled, shuffled.correctChoiceIndexes), true, question.id)

        if (['true-false', 'yes-no', 'hot-area'].includes(question.format)) {
            assert.strictEqual(shuffled, question, question.id)
        } else if (question.choices.length > 1) {
            assert.notDeepEqual(shuffled.choices, originalChoices, question.id)
        }
    }
})

test('uppercase question includes complete code and identifies the missing call', () => {
    const question = questions.find((item) => item.id === 'applied-copilot-techniques-hot-area-01')
    assert.equal(question.artifact, question.choices.join('\n'))
    assert.deepEqual(question.correctChoiceIndexes, [1])
    assert.equal(question.choices[1], 'result = message.upper')
    assert.match(question.explanation, /message\.upper\(\)/)
})

test('plan-management questions use concrete scenarios and reviewed answer keys', () => {
    const expectedAnswers = {
        'github-copilot-plans-customization-01': [0, 1, 2],
        'github-copilot-plans-customization-02': [0],
        'github-copilot-plans-customization-03': [1, 1, 2, 0],
        'github-copilot-plans-customization-04': [0],
        'github-copilot-plans-customization-05': [0, 1, 0],
        'github-copilot-plans-customization-06': [0, 1, 2],
    }
    for (const [id, expected] of Object.entries(expectedAnswers)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.deepEqual(question.correctChoiceIndexes, expected, id)
        assert.doesNotMatch(question.prompt, /according to|this source|the source table|the unit/i, id)
    }
})

test('contractual-protection questions preserve reviewed keys and current-terms caveats', () => {
    const expectedAnswers = {
        'github-copilot-contracts-public-code-01': [0],
        'github-copilot-contracts-public-code-02': [1, 0, 0],
        'github-copilot-contracts-public-code-03': [0, 1, 3],
        'github-copilot-contracts-public-code-04': [0, 1, 2, 3, 4],
        'github-copilot-contracts-public-code-05': [0],
    }
    const unitUrl = 'https://learn.microsoft.com/en-us/training/modules/github-copilot-management-and-customizations/3-github-copilot-contractual-protections-disabling-matching-public-code'
    for (const [id, expected] of Object.entries(expectedAnswers)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.equal(question.unitUrl, unitUrl, id)
        assert.deepEqual(question.correctChoiceIndexes, expected, id)
        assert.doesNotMatch(question.prompt, /according to|this source|the source table|the unit/i, id)
    }
    assert.match(questions.find((item) => item.id === 'github-copilot-contracts-public-code-01').prompt, /before March 5, 2026/)
    assert.match(questions.find((item) => item.id === 'github-copilot-contracts-public-code-05').explanation, /main agreement provides for it/)
})

test('content-exclusion questions preserve reviewed keys and their exact unit URL', () => {
    const expectedAnswers = {
        'copilot-content-exclusions-01': [0, 1, 2],
        'copilot-content-exclusions-02': [0, 1, 2],
        'copilot-content-exclusions-03': [1],
        'copilot-content-exclusions-04': [0, 1, 2, 3],
        'copilot-content-exclusions-05': [0],
    }
    const unitUrl = 'https://learn.microsoft.com/en-us/training/modules/github-copilot-management-and-customizations/4-manage-content-exclusions'
    for (const [id, expected] of Object.entries(expectedAnswers)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.equal(question.unitUrl, unitUrl, id)
        assert.deepEqual(question.correctChoiceIndexes, expected, id)
        assert.doesNotMatch(question.prompt, /according to|this source|the source table|the unit/i, id)
    }
    assert.match(questions.find((item) => item.id === 'copilot-content-exclusions-03').explanation, /not an operating-system permission/)
})

test('troubleshooting questions preserve reviewed keys and their exact unit URL', () => {
    const expectedAnswers = {
        'copilot-troubleshooting-01': [0, 1, 2],
        'copilot-troubleshooting-02': [0],
        'copilot-troubleshooting-03': [0, 1, 2],
        'copilot-troubleshooting-04': [0, 0, 1, 1],
    }
    const unitUrl = 'https://learn.microsoft.com/en-us/training/modules/github-copilot-management-and-customizations/5-troubleshoot-common-issues-with-github-copilot'
    for (const [id, expected] of Object.entries(expectedAnswers)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.equal(question.unitUrl, unitUrl, id)
        assert.deepEqual(question.correctChoiceIndexes, expected, id)
        assert.doesNotMatch(question.prompt, /according to|this source|the source table|the unit/i, id)
    }
    assert.match(questions.find((item) => item.id === 'copilot-troubleshooting-02').explanation, /fresh token/)
})

test('developer-productivity questions preserve reviewed keys and their exact unit URL', () => {
    const expectedAnswers = {
        'copilot-productivity-01': [0, 1, 2, 3],
        'copilot-productivity-02': [0, 1, 2, 3],
        'copilot-productivity-03': [0],
        'copilot-productivity-04': [0, 0, 0, 1],
        'copilot-productivity-05': [0, 1, 2, 3],
        'copilot-productivity-06': [0],
    }
    const unitUrl = 'https://learn.microsoft.com/en-us/training/modules/developer-use-cases-for-ai-with-github-copilot/2-boost-developer-productivity'
    for (const [id, expected] of Object.entries(expectedAnswers)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.equal(question.unitUrl, unitUrl, id)
        assert.deepEqual(question.correctChoiceIndexes, expected, id)
        assert.doesNotMatch(question.prompt, /according to|this source|the source table|the unit/i, id)
    }
    assert.match(questions.find((item) => item.id === 'copilot-productivity-02').explanation, /review/)
})

test('developer-preference questions preserve reviewed keys and their exact unit URL', () => {
    const expectedAnswers = {
        'copilot-developer-preferences-01': [0, 1, 2, 3, 4],
        'copilot-developer-preferences-02': [0],
        'copilot-developer-preferences-03': [0, 1, 2],
        'copilot-developer-preferences-04': [0, 0, 0, 1],
        'copilot-developer-preferences-05': [0],
    }
    const unitUrl = 'https://learn.microsoft.com/en-us/training/modules/developer-use-cases-for-ai-with-github-copilot/3-align-with-developer-preferences'
    for (const [id, expected] of Object.entries(expectedAnswers)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.equal(question.unitUrl, unitUrl, id)
        assert.deepEqual(question.correctChoiceIndexes, expected, id)
        assert.doesNotMatch(question.prompt, /according to|this source|the source table|the unit/i, id)
    }
    assert.match(questions.find((item) => item.id === 'copilot-developer-preferences-05').explanation, /persistent model training/)
})

test('SDLC questions preserve reviewed keys and their exact unit URL', () => {
    const expectedAnswers = {
        'copilot-sdlc-01': [0, 1, 2, 3, 4],
        'copilot-sdlc-02': [0, 1, 2, 3],
        'copilot-sdlc-03': [0],
        'copilot-sdlc-04': [0, 0, 0, 1],
        'copilot-sdlc-05': [0, 1],
    }
    const unitUrl = 'https://learn.microsoft.com/en-us/training/modules/developer-use-cases-for-ai-with-github-copilot/4-ai-software-development-lifecycle'
    for (const [id, expected] of Object.entries(expectedAnswers)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.equal(question.unitUrl, unitUrl, id)
        assert.deepEqual(question.correctChoiceIndexes, expected, id)
        assert.doesNotMatch(question.prompt, /according to|this source|the source table|the unit/i, id)
    }
    assert.match(questions.find((item) => item.id === 'copilot-sdlc-04').explanation, /directly carrying out deployment/)
})

test('limitations-and-impact questions preserve reviewed keys and their exact unit URL', () => {
    const expectedAnswers = {
        'copilot-impact-limitations-01': [0, 1, 2, 3, 4],
        'copilot-impact-limitations-02': [0, 1, 2],
        'copilot-impact-limitations-03': [0],
        'copilot-impact-limitations-04': [0, 1, 2, 3],
        'copilot-impact-limitations-05': [0, 0, 1, 0],
    }
    const unitUrl = 'https://learn.microsoft.com/en-us/training/modules/developer-use-cases-for-ai-with-github-copilot/5-understand-limitations-measure-impact'
    for (const [id, expected] of Object.entries(expectedAnswers)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.equal(question.unitUrl, unitUrl, id)
        assert.deepEqual(question.correctChoiceIndexes, expected, id)
        assert.doesNotMatch(question.prompt, /according to|this source|the source table|the unit/i, id)
    }
    assert.match(questions.find((item) => item.id === 'copilot-impact-limitations-03').explanation, /enabled everywhere/)
})

test('VS Code unit-testing questions preserve reviewed keys and their exact unit URL', () => {
    const expectedAnswers = {
        'copilot-vscode-unit-tests-01': [0, 1, 2, 3],
        'copilot-vscode-unit-tests-02': [0, 1, 2],
        'copilot-vscode-unit-tests-03': [0, 1, 2, 3],
        'copilot-vscode-unit-tests-04': [0, 0, 1, 1],
        'copilot-vscode-unit-tests-05': [0],
        'copilot-vscode-unit-tests-06': [0],
    }
    const unitUrl = 'https://learn.microsoft.com/en-us/training/modules/develop-unit-tests-using-github-copilot-tools/2-examine-visual-studio-code-support-unit-tests'
    for (const [id, expected] of Object.entries(expectedAnswers)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.equal(question.unitUrl, unitUrl, id)
        assert.deepEqual(question.correctChoiceIndexes, expected, id)
        assert.doesNotMatch(question.prompt, /according to|this source|the source table|the unit/i, id)
    }
    assert.match(questions.find((item) => item.id === 'copilot-vscode-unit-tests-05').explanation, /support ended on November 10, 2026/)
})

test('Copilot Chat unit-test questions preserve reviewed keys and their exact unit URL', () => {
    const expectedAnswers = {
        'copilot-chat-unit-tests-01': [0, 1, 2, 3],
        'copilot-chat-unit-tests-02': [0, 1, 2],
        'copilot-chat-unit-tests-03': [0],
        'copilot-chat-unit-tests-04': [0, 0, 0, 1],
        'copilot-chat-unit-tests-05': [0],
        'copilot-chat-unit-tests-06': [0],
    }
    const unitUrl = 'https://learn.microsoft.com/en-us/training/modules/develop-unit-tests-using-github-copilot-tools/3-generate-unit-tests-chat-view'
    for (const [id, expected] of Object.entries(expectedAnswers)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.equal(question.unitUrl, unitUrl, id)
        assert.deepEqual(question.correctChoiceIndexes, expected, id)
        assert.doesNotMatch(question.prompt, /according to|this source|the source table|the unit/i, id)
    }
    assert.match(questions.find((item) => item.id === 'copilot-chat-unit-tests-04').explanation, /can still omit scenarios/)
})

test('Plan and Agent testing questions preserve reviewed keys and their exact unit URL', () => {
    const expectedAnswers = {
        'copilot-plan-agent-tests-01': [0, 1, 2],
        'copilot-plan-agent-tests-02': [0, 1, 2, 3, 4],
        'copilot-plan-agent-tests-03': [0, 1, 2],
        'copilot-plan-agent-tests-04': [0],
        'copilot-plan-agent-tests-05': [0, 0, 0, 1],
    }
    const unitUrl = 'https://learn.microsoft.com/en-us/training/modules/develop-unit-tests-using-github-copilot-tools/4-plan-automate-tests-using-agents'
    for (const [id, expected] of Object.entries(expectedAnswers)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.equal(question.unitUrl, unitUrl, id)
        assert.deepEqual(question.correctChoiceIndexes, expected, id)
        assert.doesNotMatch(question.prompt, /according to|this source|the source table|the unit/i, id)
    }
    assert.match(questions.find((item) => item.id === 'copilot-plan-agent-tests-05').explanation, /does not establish that the suite covers/)
})

test('ghost-text and test-failure questions preserve reviewed keys and their exact unit URL', () => {
    const expectedAnswers = {
        'copilot-extend-fix-tests-01': [0, 1, 2, 3],
        'copilot-extend-fix-tests-02': [0, 1, 2],
        'copilot-extend-fix-tests-03': [0],
        'copilot-extend-fix-tests-04': [0],
        'copilot-extend-fix-tests-05': [0, 0, 0, 1],
    }
    const unitUrl = 'https://learn.microsoft.com/en-us/training/modules/develop-unit-tests-using-github-copilot-tools/5-extend-fix-tests-using-github-copilot'
    for (const [id, expected] of Object.entries(expectedAnswers)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.equal(question.unitUrl, unitUrl, id)
        assert.deepEqual(question.correctChoiceIndexes, expected, id)
        assert.doesNotMatch(question.prompt, /according to|this source|the source table|the unit/i, id)
    }
    assert.match(questions.find((item) => item.id === 'copilot-extend-fix-tests-05').explanation, /do not prove complete coverage/)
})

test('autonomous-development questions preserve reviewed keys and their exact unit URL', () => {
    const expectedAnswers = {
        'copilot-autonomous-development-01': [0, 1, 2, 3],
        'copilot-autonomous-development-02': [0, 1, 2],
        'copilot-autonomous-development-03': [0],
        'copilot-autonomous-development-04': [0, 0, 1, 0],
        'copilot-autonomous-development-05': [0],
    }
    const unitUrl = 'https://learn.microsoft.com/en-us/training/modules/github-copilot-agent-mode/3-explore-the-power'
    for (const [id, expected] of Object.entries(expectedAnswers)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.equal(question.unitUrl, unitUrl, id)
        assert.deepEqual(question.correctChoiceIndexes, expected, id)
        assert.doesNotMatch(question.prompt, /according to|this source|the source table|the unit/i, id)
    }
    assert.match(questions.find((item) => item.id === 'copilot-autonomous-development-05').explanation, /does not automatically undo/)
})

test('Copilot cloud-agent setup questions preserve reviewed keys and their exact unit URL', () => {
    const expectedAnswers = {
        'copilot-cloud-agent-setup-01': [0, 1, 2],
        'copilot-cloud-agent-setup-02': [0, 1, 2],
        'copilot-cloud-agent-setup-03': [0],
        'copilot-cloud-agent-setup-04': [0, 1, 2],
        'copilot-cloud-agent-setup-05': [0, 0, 1, 0],
    }
    const unitUrl = 'https://learn.microsoft.com/en-us/training/modules/github-copilot-code-agent/1-understand-enable-github-copilot-code-agent'
    for (const [id, expected] of Object.entries(expectedAnswers)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.equal(question.unitUrl, unitUrl, id)
        assert.deepEqual(question.correctChoiceIndexes, expected, id)
        assert.doesNotMatch(question.prompt, /according to|this source|the source table|the unit/i, id)
    }
    assert.match(questions.find((item) => item.id === 'copilot-cloud-agent-setup-05').explanation, /distinct resources/)
})

test('Copilot cloud-agent security questions preserve reviewed keys and their exact unit URL', () => {
    const expectedAnswers = {
        'copilot-cloud-agent-security-01': [0, 1, 2, 3],
        'copilot-cloud-agent-security-02': [0],
        'copilot-cloud-agent-security-03': [0, 1, 2],
        'copilot-cloud-agent-security-04': [0, 1, 1, 0],
        'copilot-cloud-agent-security-05': [0],
    }
    const unitUrl = 'https://learn.microsoft.com/en-us/training/modules/github-copilot-code-agent/2-security-risks-limitations-copilot-code-agent'
    for (const [id, expected] of Object.entries(expectedAnswers)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.equal(question.unitUrl, unitUrl, id)
        assert.deepEqual(question.correctChoiceIndexes, expected, id)
        assert.doesNotMatch(question.prompt, /according to|this source|the source table|the unit/i, id)
    }
    assert.match(questions.find((item) => item.id === 'copilot-cloud-agent-security-04').explanation, /only reduces a subset/)
})

test('Copilot cloud-agent tracking questions preserve reviewed keys and their exact unit URL', () => {
    const expectedAnswers = {
        'copilot-cloud-agent-tracking-01': [0, 1, 2, 3],
        'copilot-cloud-agent-tracking-02': [0],
        'copilot-cloud-agent-tracking-03': [0, 1, 2],
        'copilot-cloud-agent-tracking-04': [0, 0, 0, 1],
        'copilot-cloud-agent-tracking-05': [0],
    }
    const unitUrl = 'https://learn.microsoft.com/en-us/training/modules/github-copilot-code-agent/3-assign-track-troubleshoot-copilot-code-agent-tasks'
    for (const [id, expected] of Object.entries(expectedAnswers)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.equal(question.unitUrl, unitUrl, id)
        assert.deepEqual(question.correctChoiceIndexes, expected, id)
        assert.doesNotMatch(question.prompt, /according to|this source|the source table|the unit/i, id)
    }
    assert.match(questions.find((item) => item.id === 'copilot-cloud-agent-tracking-01').explanation, /not automatically supplied/)
})

test('Copilot cloud-agent customization questions preserve reviewed keys and their exact unit URL', () => {
    const expectedAnswers = {
        'copilot-cloud-agent-customization-01': [0, 1, 2, 3],
        'copilot-cloud-agent-customization-02': [0, 1, 2],
        'copilot-cloud-agent-customization-03': [0, 1, 2, 3],
        'copilot-cloud-agent-customization-04': [0, 0, 0, 1],
        'copilot-cloud-agent-customization-05': [0],
    }
    const unitUrl = 'https://learn.microsoft.com/en-us/training/modules/github-copilot-code-agent/4-customize-extend-validate-copilot-code-agent'
    for (const [id, expected] of Object.entries(expectedAnswers)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.equal(question.unitUrl, unitUrl, id)
        assert.deepEqual(question.correctChoiceIndexes, expected, id)
        assert.doesNotMatch(question.prompt, /according to|this source|the source table|the unit/i, id)
    }
    assert.match(questions.find((item) => item.id === 'copilot-cloud-agent-customization-02').explanation, /without per-call approval/)
})

test('Copilot cloud-agent responsible-use questions preserve reviewed keys and their exact unit URL', () => {
    const expectedAnswers = {
        'copilot-cloud-agent-responsible-use-01': [0, 1, 2],
        'copilot-cloud-agent-responsible-use-02': [0, 1, 2, 3],
        'copilot-cloud-agent-responsible-use-03': [0],
        'copilot-cloud-agent-responsible-use-04': [0, 1, 1, 0],
        'copilot-cloud-agent-responsible-use-05': [0],
    }
    const unitUrl = 'https://learn.microsoft.com/en-us/training/modules/github-copilot-code-agent/5-responsible-use-github-copilot-code-agent-github'
    for (const [id, expected] of Object.entries(expectedAnswers)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.equal(question.unitUrl, unitUrl, id)
        assert.deepEqual(question.correctChoiceIndexes, expected, id)
        assert.doesNotMatch(question.prompt, /according to|this source|the source table|the unit/i, id)
    }
    assert.match(questions.find((item) => item.id === 'copilot-cloud-agent-responsible-use-04').explanation, /not reliable protections/)
})

test('GitHub MCP workflow questions preserve reviewed keys and their exact unit URL', () => {
    const expectedAnswers = {
        'github-mcp-workflow-01': [0, 1, 2],
        'github-mcp-workflow-02': [0],
        'github-mcp-workflow-03': [0, 1, 3],
        'github-mcp-workflow-04': [0, 0, 1, 0],
        'github-mcp-workflow-05': [0],
    }
    const unitUrl = 'https://learn.microsoft.com/en-us/training/modules/mcp-server/2-simplify-workflow'
    for (const [id, expected] of Object.entries(expectedAnswers)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.equal(question.unitUrl, unitUrl, id)
        assert.deepEqual(question.correctChoiceIndexes, expected, id)
        assert.doesNotMatch(question.prompt, /according to|this source|the source table|the unit/i, id)
    }
    assert.match(questions.find((item) => item.id === 'github-mcp-workflow-03').explanation, /does not inherently grant unrestricted access/)
})

test('GitHub MCP VS Code setup questions preserve reviewed keys and their exact unit URL', () => {
    const expectedAnswers = {
        'github-mcp-vscode-setup-01': [0, 1, 2],
        'github-mcp-vscode-setup-02': [1, 3, 2, 0],
        'github-mcp-vscode-setup-03': [0],
        'github-mcp-vscode-setup-04': [0, 0, 0, 1, 0],
    }
    const unitUrl = 'https://learn.microsoft.com/en-us/training/modules/mcp-server/3-configure-connect'
    for (const [id, expected] of Object.entries(expectedAnswers)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.equal(question.unitUrl, unitUrl, id)
        assert.deepEqual(question.correctChoiceIndexes, expected, id)
        assert.doesNotMatch(question.prompt, /according to|this source|the source table|the unit/i, id)
    }
    assert.match(questions.find((item) => item.id === 'github-mcp-vscode-setup-03').explanation, /password-protected input/)
})

test('GitHub MCP Copilot Chat questions preserve reviewed keys and their exact unit URL', () => {
    const expectedAnswers = {
        'github-mcp-chat-01': [0, 1, 3],
        'github-mcp-chat-02': [0, 1, 2, 3],
        'github-mcp-chat-03': [0, 0, 0, 0, 1],
    }
    const unitUrl = 'https://learn.microsoft.com/en-us/training/modules/mcp-server/4-use-github-copilot-chat'
    for (const [id, expected] of Object.entries(expectedAnswers)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.equal(question.unitUrl, unitUrl, id)
        assert.deepEqual(question.correctChoiceIndexes, expected, id)
        assert.doesNotMatch(question.prompt, /according to|this source|the source table|the unit/i, id)
    }
    assert.match(questions.find((item) => item.id === 'github-mcp-chat-02').explanation, /plan summary/)
})

test('GitHub MCP reinforcement questions target Docker access, agent workflows, and PAT handling', () => {
    const expected = {
        'github-mcp-reinforcement-docker-01': {
            answer: [1],
            url: 'https://learn.microsoft.com/en-us/training/modules/mcp-server/3-configure-connect',
        },
        'github-mcp-reinforcement-agent-loop-01': {
            answer: [1],
            url: 'https://learn.microsoft.com/en-us/training/modules/mcp-server/4-use-github-copilot-chat',
        },
        'github-mcp-reinforcement-pat-01': {
            answer: [1],
            url: 'https://learn.microsoft.com/en-us/training/modules/mcp-server/3-configure-connect',
        },
    }
    for (const [id, expectedQuestion] of Object.entries(expected)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.equal(question.unitUrl, expectedQuestion.url, id)
        assert.deepEqual(question.correctChoiceIndexes, expectedQuestion.answer, id)
        assert.equal(question.format, 'single-select', id)
    }
    assert.match(questions.find((item) => item.id === 'github-mcp-reinforcement-docker-01').explanation, /does not bypass policy/)
})

test('Copilot review process questions preserve reviewed keys and their exact unit URL', () => {
    const expectedAnswers = {
        'copilot-review-process-01': [0, 1, 2, 3],
        'copilot-review-process-02': [0],
        'copilot-review-process-03': [0],
        'copilot-review-process-04': [0, 1, 3],
        'copilot-review-process-05': [0, 0, 0, 1],
    }
    const unitUrl = 'https://learn.microsoft.com/en-us/training/modules/code-reviews-pull-requests-github-copilot/2-github-copilot-review-process'
    for (const [id, expected] of Object.entries(expectedAnswers)) {
        const question = questions.find((item) => item.id === id)
        assert.ok(question, id)
        assert.equal(question.unitUrl, unitUrl, id)
        assert.deepEqual(question.correctChoiceIndexes, expected, id)
        assert.doesNotMatch(question.prompt, /according to|this source|the source table|the unit/i, id)
    }
})

test('Copilot reviewer and automatic review questions preserve reviewed keys and exact unit URLs', () => {
    const units = [
        ['https://learn.microsoft.com/en-us/training/modules/code-reviews-pull-requests-github-copilot/3-copilot-reviewer-github', {
            'copilot-github-reviewer-01': [0],
            'copilot-github-reviewer-02': [0],
            'copilot-github-reviewer-03': [0, 0, 1, 0],
            'copilot-github-reviewer-04': [0],
        }],
        ['https://learn.microsoft.com/en-us/training/modules/code-reviews-pull-requests-github-copilot/4-issues-early-automated-reviews-copilot', {
            'copilot-automated-reviews-01': [0, 1, 2],
            'copilot-automated-reviews-02': [0],
            'copilot-automated-reviews-03': [0],
            'copilot-automated-reviews-04': [0, 1, 3],
            'copilot-automated-reviews-05': [0, 0, 0, 1],
        }],
    ]
    for (const [unitUrl, expectedAnswers] of units) {
        for (const [id, expected] of Object.entries(expectedAnswers)) {
            const question = questions.find((item) => item.id === id)
            assert.ok(question, id)
            assert.equal(question.unitUrl, unitUrl, id)
            assert.deepEqual(question.correctChoiceIndexes, expected, id)
            assert.doesNotMatch(question.prompt, /according to|this source|the source table|the unit/i, id)
        }
    }
    assert.match(questions.find((item) => item.id === 'copilot-github-reviewer-04').explanation, /explicitly enabling Copilot approvals/)
})

test('answer formats have consistent cardinality and complete content', () => {
    for (const question of questions) {
        assert.ok(question.prompt.trim() && question.explanation.trim(), question.id)
        assert.ok(question.choices.length >= 2 && question.choices.every((choice) => choice.trim()), question.id)
        assert.equal(new Set(question.choices).size, question.choices.length, question.id)
        if (['single-select', 'true-false', 'hot-area'].includes(question.format)) {
            assert.equal(question.correctChoiceIndexes.length, 1, question.id)
        }
        if (question.format === 'multiple-select') {
            assert.ok(question.correctChoiceIndexes.length >= 2, question.id)
        }
        if (['matching', 'dropdown', 'yes-no'].includes(question.format)) {
            assert.ok(question.rows?.length > 0 && question.rows.every((row) => row.trim()), question.id)
        } else {
            assert.equal(question.rows, undefined, question.id)
            assert.equal(new Set(question.correctChoiceIndexes).size, question.correctChoiceIndexes.length, question.id)
        }
        if (question.format === 'true-false') assert.deepEqual(question.choices, ['True', 'False'], question.id)
        if (question.format === 'yes-no') assert.deepEqual(question.choices, ['Yes', 'No'], question.id)
        assert.doesNotMatch(question.prompt, /\b(?:this|the) (?:training )?unit\b/i, question.id)
    }
})

test('every nonpositional answer subset grades as the exact independently compared set', () => {
    for (const question of questions.filter((item) => !isPositional(item))) {
        for (let mask = 0; mask < 2 ** question.choices.length; mask += 1) {
            const answer = question.choices.flatMap((_, index) => mask & (1 << index) ? [index] : [])
            const expected = [...question.correctChoiceIndexes].sort((first, second) => first - second)
            assert.equal(isAnswerCorrect(question, answer), JSON.stringify(answer) === JSON.stringify(expected), question.id)
        }
    }
})

test('every ordering permutation grades only the reviewed sequence as correct', () => {
    function permutations(values) {
        if (!values.length) return [[]]
        return values.flatMap((value) => permutations(values.filter((item) => item !== value)).map((tail) => [value, ...tail]))
    }
    for (const question of questions.filter((item) => item.format === 'ordering')) {
        for (const answer of permutations(question.choices.map((_, index) => index))) {
            assert.equal(isAnswerCorrect(question, answer), JSON.stringify(answer) === JSON.stringify(question.correctChoiceIndexes), question.id)
        }
    }
})