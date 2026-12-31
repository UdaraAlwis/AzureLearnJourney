# GH-600 Study Notes — GitHub Certified: Agentic AI Developer

GH-600 Exam guide: https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-600

GitHub Certified: Agentic AI Developer certification: https://learn.microsoft.com/en-us/credentials/certifications/agentic-ai-developer/


LEARNING PATH 1: Developing in Agentic AI Systems Part 1 of 2 (GH-600)

LEARNING PATH 2: Developing in Agentic AI Systems Part 2 of 2 (GH-600)

## Training Quiz

Play online: [GH-600 | Agentic AI Developer Practice Quiz](https://gh600-training-quiz.vercel.app/).

The local quiz includes **27 original questions across four completed Microsoft Learn units**. It supports single-select, multiple-select, true/false, ordering, matching, dropdown completion, yes/no grids, and simplified code/workflow hot areas. It also includes mixed practice, question-type practice, incorrect and unanswered review, per-question timing, randomized choices where supported, browser-based mastery tracking, and links to the exact source unit.

From the `Training Quiz` folder, install dependencies and start the app:

```powershell
npm install
npm run dev
```

Open the local URL displayed in the terminal, usually `http://localhost:5173`. Run `npm run build` to validate a production build.

---

## LEARNING PATH 1: Developing in Agentic AI Systems Part 1 of 2 (GH-600)

### [Foundations of Agentic AI in GitHub](https://learn.microsoft.com/en-us/training/modules/foundations-agentic-ai/)

#### [Define agentic AI in the SDLC](https://learn.microsoft.com/en-us/training/modules/foundations-agentic-ai/2-define-agentic-ai)

Assistant-based systems are reactive:

- Suggest or explain but don't take repository actions
- Depend on the user to apply each step

Agent-based systems are goal-driven:

- Maintain a goal and decide intermediate actions across multiple steps
- Use tools such as GitHub APIs, CI workflows, and repository write operations
- Create durable artifacts such as branches, commits, and pull requests
- Iterate from feedback such as checks, scans, and reviews

Agents participate in existing GitHub workflows rather than replace them. Their work remains visible through branches, commits, pull requests, checks, review comments, and approvals.

#### [Explain the agent lifecycle - plan, act, evaluate](https://learn.microsoft.com/en-us/training/modules/foundations-agentic-ai/3-explain-agent-lifecycle-plan-act-evaluate)

Agentic systems use a continuous Plan → Act → Evaluate loop until success criteria are met or the work is escalated to a human.

- **Plan:** Interpret the goal and create a structured, reviewable plan with scope, success criteria, and rollback or escalation paths.
- **Act:** Execute bounded repository actions on a branch, such as changing files, pushing commits, and opening or updating a pull request.
- **Evaluate:** Use objective system signals: CI workflow runs, status checks, code review, code scanning, secret scanning, and dependency alerts.

If evaluation fails or risks remain, revise the plan, adjust the changes, and evaluate again. Rulesets and branch protection can enforce passing checks before a pull request merges.

#### [Describe GitHub as the system of record and control plane](https://learn.microsoft.com/en-us/training/modules/foundations-agentic-ai/4-describe-github-system-record-control-plane)

GitHub provides a record of agent work and, when controls are configured, a place to supervise and constrain it.

- **System of record:** Issues and discussions capture intent; repositories, branches, commits, and pull requests capture changes; workflow runs, artifacts, and review history record evidence and decisions.
- **Control plane:** Pull requests make proposals reviewable. Configured required reviews, status checks, rulesets, and branch protection can gate merges; enforcement depends on policy, permissions, and any authorized bypasses.
- `CODEOWNERS` routes review requests by path. Requiring a code owner's approval is a separate branch-protection or ruleset setting; draft pull requests do not automatically request code-owner reviews until ready for review.
- Apply least privilege to Actions workflow tokens and tool credentials: use restrictive defaults and grant additional permissions only to jobs that need them.
- Jobs referencing a protected environment must satisfy its configured rules before running or accessing its environment secrets. Required reviewers can gate sensitive deployments; availability and bypass settings vary.
- Some agent pull-request workflows require a human to approve workflow execution. These controls are configuration-dependent, not automatic guarantees. See [code owners](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners), [workflow token permissions](https://docs.github.com/en/actions/security-for-github-actions/security-guides/automatic-token-authentication), and [environment protection](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments).

#### [Identify responsibilities, risks, anti-patterns, and traceability needs](https://learn.microsoft.com/en-us/training/modules/foundations-agentic-ai/5-identify-risks-traceability)

Agents can execute work, but people and teams remain accountable for outcomes and for the controls governing that work.

- Accountable parties define the task, set permissions, choose and configure controls, and approve the resulting change. A pull request makes the proposal visible while keeping acceptance a human decision.
- Watch for **planless execution**, **over-permissioned agents**, **hidden reasoning** (missing assumptions or decisions), and **blind trust in automation**. A passing CI run only covers the checks that actually ran.
- Mitigate planless work with an inspectable plan or rationale in the pull request and review before merge. Limit token and tool permissions, restrict workflow triggers, and protect sensitive environments.
- Preserve context by recording assumptions, decision points, and links to workflow evidence. Combine checks with CODEOWNERS, required reviews, and risk-based approval rather than relying on automation alone.
- Maintain a reconstructable audit trail: stated goal, inspectable plan, bounded branch and commits, workflow evidence and artifacts, human review and approval, and a clear outcome such as merge, revert, or escalation.
- Relevant evidence can include review comments, workflow runs and uploaded artifacts, code or secret scanning results, and organization audit-log events where available. Traceability helps explain what changed, who approved it, what evidence existed, and what happened next.

### [Designing Agent Architecture and SDLC Integration](https://learn.microsoft.com/en-us/training/modules/design-agent-architecture-integration/)

### [Tooling, MCP, and Agent Execution Environments](https://learn.microsoft.com/en-us/training/modules/agent-tooling-mcp-execution-environments/)

---

## LEARNING PATH 2: Developing in Agentic AI Systems Part 2 of 2 (GH-600)

### [Multi-Agent systems and orchestration](https://learn.microsoft.com/en-us/training/modules/multi-agent-systems-orchestration/)

### [Memory, State, and Evaluation](https://learn.microsoft.com/en-us/training/modules/memory-state-evaluation/)

### [Governance, guardrails, and operations](https://learn.microsoft.com/en-us/training/modules/governance-guardrails-operations/)

WIP

## Certification Goal

**GitHub Certified: Agentic AI Developer (GH-600)**  
**Status:** In progress

That's all the notes, good luck with the GH-600 exam! ^_^

-Udara Alwis

[CONTINUATION PROMPT FOR LLM]

Continue the GH-600 study notes and quiz incrementally. If I provide multiple URLs, handle each completed Microsoft Learn unit separately. Before editing:

- Verify each exact URL resolves to one completed Learn unit, not a module overview, exercise, or knowledge check. Read the authoritative unit content. If it is inaccessible or cannot be verified, ask me for the text instead of guessing.
- Recheck the current [GH-600 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-600) for relevant objectives. Verify changing GitHub or Microsoft product, policy, and interface details against current official documentation; distinguish current guidance from older Learn wording when they differ.

Then make only changes supported by the completed unit:

- Add concise, plain-language notes with focused hyphen bullets under the matching module in `GH-600/README.md`. Do not mark an entire module complete based on one unit. Update any completed-unit coverage list.
- Add an appropriate number of original questions for each completed unit in `GH-600/Training Quiz/src/questions.ts`. Use the exact unit URL in every question's `sourceUrl`, standalone decision scenarios, and useful rationales for the correct answer and plausible incorrect choices. Use fewer questions for narrow units and more for broad or especially important content; do not force a fixed count.
- Use only supported formats: `single-select`, `multiple-select`, `true-false`, `ordering`, `matching`, `dropdown`, `yes-no`, and `hot-area`. Ordered answers must use sequence indexes. Row-based formats must include `rows` and one correct choice index per row. Do not force an order onto independent actions or invent workflows not in the source.
- Never mention the Learn unit, source wording, or the learner in question prompts. Do not use copied exam items, remembered or leaked questions, dumps, or community-reported "actual exam" questions. Do not claim a guaranteed official exam format mix.
- Preserve every existing question ID and the `agentic-ai-developer-quiz-progress` localStorage key so saved mastery remains valid. Preserve mixed practice, question-type practice, progress-based practice for incorrect and unanswered questions, per-question timing, randomized choices where supported, keyboard accessibility, responsive layout, and GH-600-only browser progress. Keep semantically fixed choices such as true/false and yes/no in their meaningful order.
- If the quiz README documents question-bank totals or unit coverage, update them only after measuring the exported question count and distinct `sourceUrl` values; do not rely on stale totals.
- Run `npm test` and `npm run build` from `GH-600/Training Quiz`. Run `npm run lint` if that script is available; report clearly when it is not. If UI behavior changes, verify the affected flow at desktop and mobile sizes without overwriting saved browser progress.
- Do not add content from unfinished units or make unrelated UI changes.

Report the notes and questions added, the verified question and distinct-unit totals, and which checks passed or were unavailable.