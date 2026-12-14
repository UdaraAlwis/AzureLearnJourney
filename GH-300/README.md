# GH-300 Study Notes — GitHub Copilot

GH-300 Exam guide: https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-300

GitHub Copilot certification: https://learn.microsoft.com/en-us/credentials/certifications/github-copilot/

LEARNING PATH 1: [GitHub Copilot Fundamentals Part 1 of 2](https://learn.microsoft.com/en-us/training/paths/copilot/) (GH-300)

LEARNING PATH 2: [GitHub Copilot Fundamentals Part 2 of 2](https://learn.microsoft.com/en-us/training/paths/gh-copilot-2/) (GH-300)

## Training Quiz

Play online: [GH-300 | GitHub Copilot Practice Quiz](https://gh300-training-quiz.vercel.app/).

The local quiz app includes original practice questions only for completed Microsoft Learn units and records GH-300 progress in your browser. It currently covers **Mitigate AI risks**, **Microsoft and GitHub's six principles of responsible AI**, **GitHub Copilot, your AI pair programmer**, **Interact with Copilot**, **Set up, configure, and troubleshoot GitHub Copilot**, **Prompt engineering foundations and best practices**, **GitHub Copilot user prompt process flow**, **GitHub Copilot data**, **GitHub Copilot Large Language Models (LLMs)**, **Introduction to Copilot Spaces**, **Sharing, discoverability, and governance**, **Do's and Don'ts of working in a Space**, **Advanced GitHub Copilot features**, **Applied GitHub Copilot techniques**, **Code completion with GitHub Copilot**, **GitHub Copilot Chat**, **GitHub Copilot on GitHub.com**, **GitHub Copilot for the Command Line**, **The GitHub Copilot app**, **Explore GitHub Copilot plans and their associated management and customization features**, **Explore contractual protections in GitHub Copilot and disabling matching public code**, **Manage content exclusions**, **Troubleshoot common problems with GitHub Copilot**, **Boost developer productivity with AI**, **Align with developer preferences**, **AI in the Software Development Lifecycle (SDLC)**, **Understand limitations and measure impact**, **Examine Visual Studio Code support for unit testing**, **Generate unit tests with the GitHub Copilot Chat view**, **Plan and automate test workflows using the Plan and Agent modes**, **Extend tests with ghost text and fix failing tests**, **Explore the power of autonomous development assistance**, **Understanding and enabling Copilot in the cloud**, **Security, risks, and limitations of Copilot in the cloud**, **Assigning, tracking, and troubleshooting Copilot in the cloud**, **Customizing, extending, and validating Copilot in the cloud**, **Responsible use of Copilot in the cloud**, **Simplify your AI workflow with GitHub MCP Server**, **Configure, connect, and use GitHub MCP Server in VS Code**, and **Using GitHub MCP Server with Copilot Chat**.

It also covers **What GitHub Copilot adds to the review process**, **Using Copilot as a reviewer in GitHub.com**, and **Catching issues early and automating reviews with Copilot**.

From the `Training Quiz` folder, install dependencies and start the app:

```powershell
npm install
npm run dev
```

Open the local URL displayed in the terminal, usually `http://localhost:5173`. Run `npm run build` to validate a production build.

Practice includes single/multiple choice, true/false, drag-and-drop ordering and matching, dropdown completion, yes/no statement grids, and simplified code/settings hot areas. Mixed practice shuffles the full bank. These are original exercises based on completed units, not copied exam items or a guaranteed GH-300 format mix. See the [quiz format research and limitations](Training%20Quiz/README.md#format-research-2026-11-09) and the [official GitHub exam demo](https://GHCertDemo.starttest.com).

---

## LEARNING PATH 1: [GitHub Copilot Fundamentals Part 1 of 2](https://learn.microsoft.com/en-us/training/paths/copilot/) (GH-300)

### [Responsible AI with GitHub Copilot](https://learn.microsoft.com/en-us/training/modules/responsible-ai-with-github-copilot/)

#### [Mitigate AI risks](https://learn.microsoft.com/en-us/training/modules/responsible-ai-with-github-copilot/2-manage-ai-risks)

Responsible AI guides the development, assessment, and deployment of AI systems so they are safe, trustworthy, and ethical.

- Keep people and their goals at the center of AI system design decisions.
- Consider risks from hard-to-interpret decisions, including weak transparency and accountability.
- Anticipate unintended harmful outcomes, such as biased decisions and privacy violations.
- Reduce risk with robust governance, transparent AI processes, and human oversight.
- Balance AI innovation and efficiency with measures that minimize negative impacts and support fair, reliable outcomes.

#### [Microsoft and GitHub's six principles of responsible AI](https://learn.microsoft.com/en-us/training/modules/responsible-ai-with-github-copilot/3-six-principles-of-responsible-ai)

Microsoft and GitHub use six Responsible AI principles to guide the development and use of AI systems.

- **Fairness:** Treat similarly situated people fairly; use balanced data, bias testing, and monitoring to reduce unfair outcomes.
- **Reliability and safety:** Build systems that behave consistently as intended, respond safely to unexpected conditions, and resist harmful manipulation.
- **Privacy and security:** Obtain consent, minimize collection, protect or anonymize personal data, encrypt sensitive data, and restrict access.
- **Inclusiveness:** Design for diverse users, communities, geographies, languages, abilities, and connectivity constraints.
- **Transparency:** Make operation, design choices, capabilities, limitations, and decisions understandable; support logging, reporting, and auditing.
- **Accountability:** People and organizations remain responsible for system operation, continuous monitoring, and risk mitigation.

### [Introduction to GitHub Copilot](https://learn.microsoft.com/en-us/training/modules/introduction-to-github-copilot/)

#### [GitHub Copilot, your AI pair programmer](https://learn.microsoft.com/en-us/training/modules/introduction-to-github-copilot/2-github-copilot-your-ai-pair-programmer)

GitHub Copilot is an AI pair programmer that helps developers create, understand, test, review, and ship code across popular programming languages and supported development environments.

- Copilot Chat uses code context to answer questions, explain code or errors, generate tests or documentation, and explore feature implementations.
- Pull request summaries and code review assistance help reviewers understand changes, identify potential issues and edge cases, and propose improvements.
- Copilot CLI can suggest commands and code, generate shell scripts, explain output or errors, and help create or improve projects from the terminal.
- Copilot Spaces provide a context-rich place to explore a project, plan work, refine requirements, and iterate on designs.
- Copilot Cloud Agent can perform multi-step coding tasks, such as generating related files, implementing a feature set, or scaffolding from a specification, under developer direction.
- Plans differ by usage capacity and organizational capabilities: Free has limited usage; Pro and Pro+ add individual capacity and priority access; Business adds centralized controls and protections; Enterprise adds personalized organization-aware features.

#### [Interact with Copilot](https://learn.microsoft.com/en-us/training/modules/introduction-to-github-copilot/3-interacting-with-copilot)

Use the interaction method that best fits the current task, then review Copilot output before using it.

- Inline suggestions appear as grayed-out code while typing; accept with `Tab` or the right arrow, and reject with `Esc` or by continuing to type.
- Use the VS Code Command Palette to run Copilot actions such as **Explain This** and **Generate Unit Tests**.
- Copilot Chat supports natural-language questions and requests; Inline Chat targets the current code location without leaving the editor.
- Inline Chat slash commands include `/explain`, `/suggest`, `/tests`, and `/comment` for targeted actions.
- Comments can describe intended functionality for code generation. For complex code, cycle through alternative suggestions to compare approaches.
- Well-structured, well-commented code gives Copilot better context and can improve the relevance of its suggestions.

#### [Set up, configure, and troubleshoot GitHub Copilot](https://learn.microsoft.com/en-us/training/modules/introduction-to-github-copilot/4-setup-configure-troubleshoot)

Start with a GitHub account that has access to GitHub Copilot, then install and authorize Copilot in the chosen environment.

- GitHub Copilot is available on GitHub.com without an extension and as an extension in VS Code, Visual Studio, JetBrains IDEs, and Neovim.
- In VS Code, install the **GitHub Copilot** extension and sign in to GitHub when prompted to authorize VS Code.
- Use the Copilot status icon to enable or disable Copilot completions globally or only for the language of the active file.
- In VS Code settings, under **Extensions** > **GitHub Copilot**, use **Editor: Enable Auto Completions** to control inline suggestions and language-specific behavior.
- For connection issues, inspect VS Code extension logs with **Developer: Open Log File** or **Developer: Open Extensions Logs Folder**; if normal logs are empty, inspect Electron logs through **Help** > **Toggle Developer Tools**.
- Network restrictions, firewalls, and proxies can affect Copilot connectivity. Run **GitHub Copilot: Collect Diagnostics** from the Command Palette to collect information for investigation or support.

##### Completed exercise: Develop with AI-powered code suggestions using GitHub Copilot and VS Code

- Microsoft Learn exercise: [Develop with AI-powered code suggestions by using GitHub Copilot and VS Code](https://learn.microsoft.com/en-us/training/modules/introduction-to-github-copilot/5-exercise?source=learn)
- Exercise repository: [UdaraAlwis/skills-getting-started-with-github-copilot](https://github.com/UdaraAlwis/skills-getting-started-with-github-copilot)
- Completed exercise issue: [Issue #1 — Exercise: Get started using GitHub Copilot](https://github.com/UdaraAlwis/skills-getting-started-with-github-copilot/issues/1)

### [Introduction to prompt engineering with GitHub Copilot](https://learn.microsoft.com/en-us/training/modules/introduction-prompt-engineering-with-github-copilot/)

#### [Prompt engineering foundations and best practices](https://learn.microsoft.com/en-us/training/modules/introduction-prompt-engineering-with-github-copilot/2-prompt-engineering-foundations-best-practices)

Prompt engineering is the practice of giving Copilot clear instructions so it can generate code appropriate to the project and task.

- Use the **4 Ss**: make each prompt **Single** in purpose, **Specific** in instructions, **Short** but clear, and **Surrounded** by useful context such as descriptive filenames and related open files.
- Add relevant comments, requirements, and examples to clarify intended behavior; Copilot can also use parallel open editor tabs as context.
- Start with a focused prompt, then assert and iterate: refine the request with missing details or examples instead of accepting a weak first result.
- **Zero-shot** prompting gives no example and suits common patterns; **one-shot** uses one example to establish a pattern; **few-shot** uses several examples for more complex patterns, scenarios, or edge cases.
- For long Copilot Chat conversations, summarize prior context or reset the chat with essential details for a new task to keep requests focused and manage processing usage.
- Role prompting asks Copilot to act as a relevant specialist, such as a security expert, performance expert, or testing specialist, to produce more targeted suggestions.
- Review generated output before use; clear prompts improve relevance but do not guarantee production-ready code.

#### [GitHub Copilot user prompt process flow](https://learn.microsoft.com/en-us/training/modules/introduction-prompt-engineering-with-github-copilot/3-github-copilot-user-prompt-process-flow)

Copilot turns a prompt into a suggestion through secure inbound processing, model generation, and validated outbound delivery.

- The prompt is sent over HTTPS. Copilot gathers nearby code, the filename and file type, adjacent open tabs, project structure and paths, and programming-language or framework information.
- Fill-in-the-Middle (FIM) pre-processing considers code before and after the cursor to build broader context for a suggestion.
- A proxy in a GitHub-owned Microsoft Azure tenant filters traffic and blocks attempts to manipulate the system or reveal how suggestions are generated.
- Content filtering screens for hate speech, inappropriate content, and personal data before the filtered prompt is sent to an LLM for code generation.
- Generated responses are filtered again and checked for code-quality, security, and ethical concerns; responses with XSS or SQL-injection risks can be identified during validation.
- Administrators can optionally block suggestions matching public code. Current documentation describes comparison with surrounding code of about 150 characters, not a universal minimum suggestion length; failed responses can be withheld.
- Only responses that pass checks are delivered. Acceptance, modification, and rejection contribute to the feedback loop for subsequent interactions.

#### [GitHub Copilot data](https://learn.microsoft.com/en-us/training/modules/introduction-prompt-engineering-with-github-copilot/4-github-copilot-data)

Data handling differs between code suggestions and chat experiences, and available context is limited.

- Retention, conversation history, and model-training permission are separate concerns. Do not treat an editor feature as a universal guarantee of zero retention or no training use.
- Under GitHub's standard data-protection terms, Copilot Business and Enterprise customer data is not used to train AI models. Personal-plan subscribers can disable model-training use in their personal Copilot settings.
- Copilot Chat formats responses for the chat interface and maintains conversation history so follow-up questions can use prior context.
- Retention depends on the plan, interface, model, and current terms. The Learn unit's editor/CLI versus GitHub/mobile retention periods should not be memorized as universal current guarantees. Check [current GitHub data-training policy](https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies#model-training-and-improvements) and applicable service terms.
- Copilot Chat can handle direct questions, code requests, open-ended guidance, and contextual prompts containing code or scenario details.
- Context windows limit the code and text Copilot can process at once. Break complex work into smaller focused requests or provide relevant snippets. Capacity varies by model and feature; the unit's 4k-token example is not a universal current limit.

#### [GitHub Copilot Large Language Models (LLMs)](https://learn.microsoft.com/en-us/training/modules/introduction-prompt-engineering-with-github-copilot/5-github-copilot-large-language-models)

LLMs are AI neural networks trained on large volumes of text to understand, generate, and manipulate language.

- LLMs use millions or billions of parameters that are tuned during training, enabling them to predict contextually relevant and coherent text.
- Their broad training and versatility let them be tailored for specialized tasks, domains, and languages.
- Copilot uses LLMs with context from the current file and other open IDE files or tabs to provide relevant code completions.
- **Fine-tuning** adapts a pretrained model to a specific task or domain by training it on a smaller target dataset while retaining knowledge from the source model.
- **LoRA** (Low-Rank Adaptation) fine-tuning trains small added components while keeping pretrained base weights frozen, reducing adaptation costs. The adapted system's behavior still changes.

### [Introduction to Copilot Spaces](https://learn.microsoft.com/en-us/training/modules/introduction-copilot-spaces/)

#### [Introduction](https://learn.microsoft.com/en-us/training/modules/introduction-copilot-spaces/1-introduction)

A GitHub Copilot Space is a dedicated Copilot chat grounded in a curated, topic-specific set of context.

- Add GitHub files, issues, pull requests, and free-text instructions to focus the Space on a service, runbook, dataset, or other narrow topic.
- Use a Space when consistent, reproducible, domain-specific answers matter more than broad repository discovery; tightly scoped context tends to yield more predictable, grounded responses.
- Attach repository code, documentation, configuration, and other assets as context. Linked GitHub files come from the repository's default branch, keeping them current as the repository changes.
- Write brief, focused, actionable instructions for goals, style preferences, workflows, or canonical examples. Instructions can be updated as the Space evolves.
- Keep the Space small because model context limits still apply. The selected sources and their order affect responses, so put the most important files and instructions first.

#### [Sharing, discoverability, and governance](https://learn.microsoft.com/en-us/training/modules/introduction-copilot-spaces/3-share-discover-govern)

Manage a Copilot Space so it remains easy to find, safe to share, current, and useful over time.

- Set ownership and visibility to match the intended audience. Share by link and, where available, use organization browsing or catalogs to aid discovery.
- Use a clear, purpose-driven title and short description that state the Space's scope, audience, and expected outputs. Keep one job per Space.
- A Space does not grant access. GitHub's existing repository, issue, and pull-request permissions determine which linked content a viewer can use or see reflected in answers.
- Avoid pasting sensitive data into free-text notes. Prefer version-controlled linked files, where existing review processes and permissions apply.
- Linked default-branch files and attached issues or pull requests stay current as their sources change. For branch-specific or historical guidance, narrow the references or provide the exact needed content as an example or supported text attachment.
- Assign an owner, document how to use the Space, include canonical output examples, and set a regular review cadence to validate links, test representative prompts, prune stale sources, and confirm visibility.
- Split a Space that grows beyond one job into smaller Spaces to preserve discovery and consistent answer quality.

#### [Do's and Don'ts of working in a Space](https://learn.microsoft.com/en-us/training/modules/introduction-copilot-spaces/6-working-guide-space)

Work in a Space as a focused environment for one task or domain, using only the context it contains.

- Keep questions tightly scoped to attached files, issues, pull requests, and notes; reuse the Space's terminology to support consistent answers.
- Confirm the intended result, then refine requests with concrete constraints such as output format, time range, file path, or sections to examine. Ask for runnable code, queries, or commands and, where useful, source references for traceability.
- A Space does not automatically discover content outside its included context unless an explicitly attached repository-search capability is available in the environment.
- If responses drift, tighten instructions, add one to three high-quality examples of the desired output, and remove noisy or irrelevant sources.
- Keep context fresh, focused, and ordered: linked files track the default branch, and the most important sources or examples should appear first.
- Do not use `@` mentions to notify people or invoke other Copilot extensions from a Space; these interactions are not supported there.
- Do not let a Space exceed context limits or grow beyond one job. Reduce sources or split it into smaller Spaces when answers degrade or size warnings appear.
- Do not paste sensitive data into free-text notes; prefer repository files or supported uploads so standard permissions and review processes apply.

##### Completed exercise: Democratize tribal knowledge using Copilot Spaces

- Exercise repository: [UdaraAlwis/skills-scale-institutional-knowledge-using-copilot-spaces](https://github.com/UdaraAlwis/skills-scale-institutional-knowledge-using-copilot-spaces)

### [Using advanced GitHub Copilot features](https://learn.microsoft.com/en-us/training/modules/advanced-github-copilot/)

#### [Advanced GitHub Copilot features](https://learn.microsoft.com/en-us/training/modules/advanced-github-copilot/2-advanced-github-copilot-features)

Use the interaction style that fits the coding task: inline suggestions, chat, inline chat, and agents.

- Inline suggestions appear as ghost text and can be accepted with `Tab`; Copilot uses open files as context by default, and comments can provide additional prompts.
- Use the chat pane to ask about the current code or other software-development topics.
- In VS Code, inline chat keeps the interaction near the code; open it with `Ctrl+I` on Windows or `Command+I` on macOS.
- Slash commands such as `/tests` and `/docs` select a focused intent and can help produce relevant results with shorter prompts.
- VS Code agents can answer using a specific context; for example, the `@terminal` agent can interact with the terminal.

#### [Applied GitHub Copilot techniques](https://learn.microsoft.com/en-us/training/modules/advanced-github-copilot/4-applied-copilot-techniques)

Apply implicit prompts and selectively provide context to work more effectively in an existing project.

- Select code and use inline chat with `/fix` to request a code fix; slash commands such as `/doc`, `/explain`, `/generate`, `/optimize`, and `/tests` express common intents in chat or inline chat.
- Ask Copilot to use relevant context such as the workspace or terminal output. The `@terminal` agent can help with terminal errors and commands; open files are also used as context by default.
- Make prompts more specific when needed, such as requiring a Python virtual environment in a generated Dockerfile; reword the request if suggestions miss the requirement.

### [GitHub Copilot Across Environments: IDE, Chat, GitHub.com, Command Line Techniques, and the GitHub Copilot App](https://learn.microsoft.com/en-us/training/modules/github-copilot-across-environments/)

#### [Code completion with GitHub Copilot](https://learn.microsoft.com/en-us/training/modules/github-copilot-across-environments/2-code-completion-with-git-hub-copilot)

Use context-aware IDE completions to draft code, compare alternatives, and follow the project's conventions.

- Suggestions can complete a line or an entire block. Accept the whole suggestion, accept part, or ignore it; available controls depend on the editor and keybindings.
- Hover over ghost text to reveal suggestion controls, then use the forward/backward arrows to compare alternatives. The documented shortcuts are `Alt+]` for next and `Alt+[` for previous on Windows/Linux, and `Option+]` / `Option+[` on macOS.
- Existing code can guide method implementations, naming, formatting, comment style, and design patterns; these are context-based suggestions, not guaranteed enforcement.
- Copilot interprets comment intent with natural-language processing and relates comments to surrounding code through contextual analysis.
- Inline comments, block comments, Python docstrings, TODOs, and API documentation can guide completions. Comments can describe a function, clarify names, or specify an algorithm to influence the suggested implementation.
- Copilot supports many languages and frameworks, including Python, JavaScript, Java, TypeScript, Ruby, Go, C#, and C++; that list is not exhaustive. Plan quotas in older training examples can change.

#### [GitHub Copilot Chat](https://learn.microsoft.com/en-us/training/modules/github-copilot-across-environments/3-git-hub-copilot-chat)

Use Copilot Chat for conversational help with code generation, debugging, explanations, and focused follow-up requests.

- Ask for help with complex code generation, errors, or understanding unfamiliar code; include the relevant code and error details so the response has useful context.
- Scope a request to a specific file with a `#file:` reference, such as `#file:controller.js`.
- Slash commands express task intent: `/doc` adds comments, `/explain` explains code, `/fix` proposes a fix, `/generate` creates code, `/optimize` suggests efficiency improvements, and `/tests` creates unit tests. Command availability can vary by client and version.
- Use `@terminal` for terminal-related questions and `@vscode` for VS Code questions such as debugging or settings. These direct the chat context; they do not imply that suggested commands or changes are automatically executed.
- In supported IDE integrations, thumbs-up/down controls let you rate a Chat suggestion as helpful or unhelpful. Treat feedback controls as product-specific rather than universal.

#### [GitHub Copilot on GitHub.com](https://learn.microsoft.com/en-us/training/modules/github-copilot-across-environments/4-git-hub-copilot-github-web)

GitHub.com surfaces Copilot assistance across repository, issue, pull request, discussion, review, and Actions workflows, subject to current product access and settings.

- On repository pages, ask Copilot to explain code, describe project structure, or draft repository documentation.
- In issues, use Copilot to break down a problem, brainstorm approaches, or clarify reproduction steps.
- In pull requests and code review, Copilot can summarize changes, suggest improvements, help with merge-conflict resolution, draft review comments, and analyze security or performance concerns.
- For a failed GitHub Actions workflow, ask Copilot to interpret logs, explain likely causes, and suggest reliability improvements.
- GitHub.com Copilot tasks may run in the background. Treat generated summaries and recommendations as reviewable suggestions, not verified changes; current plan, policy, and interface determine which actions are available.
- Older training examples include request-unit prices and model names that change over time; check current GitHub documentation for present-day billing and availability.

#### [GitHub Copilot for the Command Line](https://learn.microsoft.com/en-us/training/modules/github-copilot-across-environments/5-git-hub-copilot-for-the-command-line)

Copilot CLI can explain shell commands, suggest commands from natural-language tasks, and revise suggestions in an interactive terminal session.

- The unit shows Homebrew installation with `brew install copilot-cli`, launching interactive mode with `copilot`, and one-shot prompts with `copilot -i "..."`.
- At first launch, CLI asks whether to trust the current folder because it may read, modify, or execute files there. Only trust directories whose contents and operations are appropriate for the session.
- Use `@` to select a file as context. Use natural language to explain tasks or revise suggestions; slash commands control the session and its configuration.
- Useful commands include `/help`, `/explain`, `/suggest`, `/revise`, `/feedback`, and `/exit`. `/model`, `/theme`, `/skills`, `/mcp`, `/list-dirs`, and `/reset-allowed-tools` manage settings or capabilities; slash commands are not interchangeable with task prompts.
- CLI can suggest a shell command and ask whether to execute it. Inspect the proposed command and its target before approving execution.
- The unit describes local sandboxing with `/sandbox enable` and a GitHub-hosted cloud sandbox started with `copilot --cloud`. Cloud sandbox use can depend on organization or enterprise policy. Verify current CLI syntax and availability because CLI features evolve.

#### [The GitHub Copilot app](https://learn.microsoft.com/en-us/training/modules/github-copilot-across-environments/5-1-github-copilot-app)

The native desktop app for macOS, Windows, and Linux coordinates agent-assisted work from an issue or task through code review and pull-request completion.

- Agent sessions are tied to a branch or pull request and isolated with Git worktrees, allowing multiple tasks to run in parallel without interfering.
- Choose a session mode to match the needed oversight: **Interactive** collaborates step by step, **Plan** presents a plan for review before changes, and **Autopilot** performs well-defined work with minimal intervention.
- The app is powered by the Copilot CLI runtime, so existing CLI tools, skills, and configuration can carry forward. It complements rather than replaces the IDE, CLI, or GitHub.com.
- Use `/chronicle standup` to summarize recent work across sessions, or `/chronicle` to review past activity.
- Voice dictation uses a local transcription model: configure its shortcut and microphone access, speak a prompt, then review or edit the transcription before submitting it.
- App workflows include reviewing diffs, monitoring checks and CI, responding to feedback, and progressing pull requests. Agent Merge can help address review comments and failing checks; review proposed changes before merging.

### [Management and customization considerations with GitHub Copilot](https://learn.microsoft.com/en-us/training/modules/github-copilot-management-and-customizations/)

#### [Explore GitHub Copilot plans and their associated management and customization features](https://learn.microsoft.com/en-us/training/modules/github-copilot-management-and-customizations/2-explore-github-copilot-plans-associated-management-customization-features)

The Learn unit's Free/Pro, Business, and Enterprise matrix is a historical teaching example. Use the current GitHub plan matrix below for present-day comparisons; availability can still depend on licensing, administrator policy, and product surface.

**Current plan families**

| Scope | Plans | Management model |
| --- | --- | --- |
| Individual | Free, Student, Pro, Pro+, Max | Individuals manage personal Copilot settings. Free/Student have limited feature access; paid plans add capacity and model options. |
| Organization | Business | Organizations centrally manage member access and Copilot policies. |
| Enterprise | Enterprise; eligible enterprises may use Copilot Access | Enterprise is designed for GitHub Enterprise Cloud and includes Business capabilities plus enterprise features. Copilot Access has the same feature/model eligibility as Enterprise but usage is metered rather than covered by an included credit pool. |

**Current feature comparison**

| Feature | Individual plans | Business | Enterprise / eligible Copilot Access |
| --- | --- | --- | --- |
| Personal or repository custom instructions | Yes | Yes | Yes |
| Organization custom instructions | No | Yes | Yes |
| Prompt files and MCP | Yes | Yes | Yes |
| Block suggestions matching public code | Personal setting | Organization policy | Organization/enterprise policy |
| Exclude specified files from Copilot | No | Yes | Yes |
| Organization-wide feature/policy management | No | Yes | Yes |
| Audit logs and pull request summaries | No | Yes | Yes |
| Chat tailored to a private codebase | No | No | Yes |
| Attach organizational knowledge bases to chat | No | No | Yes |

For privacy, current GitHub documentation says Business and Enterprise customer data is not used to train AI models under its standard data-protection terms; personal-plan subscribers can disable model-training use in personal settings. This is separate from retention and from feature availability.

For administration, organization owners manage policies for members. Enterprise-level policies can constrain what an organization may enable, so organization settings cannot override an explicit enterprise decision. Users with an organization-assigned seat inherit the organization's public-code matching policy rather than controlling that setting personally.

When comparing options, identify whether the requirement is personal customization, organization-wide control, file exclusion, private-code context, or enterprise governance. GitHub changes plan names and entitlements; consult the [current plan comparison](https://docs.github.com/en/copilot/get-started/plans), [organization policy guide](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-organization/manage-policies), and [enterprise policy behavior](https://docs.github.com/en/copilot/concepts/enterprise/policies) before purchasing or changing settings. Prices, quotas, and older SAML/IP-indemnity claims are intentionally omitted here because they can change and weren't part of the current plan matrix reviewed.

#### [Explore contractual protections in GitHub Copilot and disabling matching public code](https://learn.microsoft.com/en-us/training/modules/github-copilot-management-and-customizations/3-github-copilot-contractual-protections-disabling-matching-public-code)

Public-code matching settings control whether a suggestion that matches indexed public GitHub code is blocked or can be shown with a code reference.

- For an organization- or enterprise-assigned Copilot seat, an administrator manages the public-code matching policy for members; a member's personal setting can be locked to that policy. An individually paid subscriber can manage the setting in personal Copilot settings.
- When matching suggestions are allowed, or the product surface has no Block mode, references may show the matching repository, file, and available license information. The public-code index is limited to public GitHub repositories, is refreshed periodically, and may not include recent or changed content.
- The Learn unit describes a legacy arrangement where Business/Enterprise IP indemnity requires public-code matching to be blocked. The [archived Copilot Product Specific Terms](https://github.com/customer-terms/github-copilot-product-specific-terms) applied to Business/Enterprise licenses purchased directly from GitHub before March 5, 2026; do not treat that clause as universal current legal protection.
- The [Generative AI Services Terms](https://github.com/customer-terms/github-generative-ai-services-terms) apply to direct GitHub purchases under a volume licensing agreement. They say third-party claim defense applies only if the customer's main agreement provides for it. Microsoft-purchased services follow Microsoft Product Terms, while personal customers are governed by the GitHub Terms of Service. Check the applicable agreement rather than promising indemnity based only on a setting.

#### [Manage content exclusions](https://learn.microsoft.com/en-us/training/modules/github-copilot-management-and-customizations/4-manage-content-exclusions)

Content exclusions help prevent Copilot from using specified files and paths as context. Current GitHub documentation lists support for Copilot Business and Enterprise, with behavior varying by product surface; confirm the current policy documentation before relying on an exclusion.

- Repository administrators can set exclusions for organization-owned repositories they administer. Organization owners can apply exclusions to users assigned Copilot seats by that organization; enterprise exclusions apply across Copilot users in the enterprise. Repository settings are available for organization-owned repositories, not personal repositories.
- In repository settings, open **Settings** > **Code, planning, and automation** > **Copilot**, then add patterns under **Paths to exclude in this repository**. Organization and enterprise owners can also define repository/path patterns in their Copilot content-exclusion settings.
- Excluded file content is not used for inline suggestions in that file or as context for suggestions elsewhere, Copilot responses, or Copilot code review. This can reduce the useful context available to Copilot.
- Exclusion is a guardrail, not a filesystem security boundary. An IDE may still provide semantic information about excluded files; agent tools may miss indirect file access; symlinks, remote filesystems, and third-party clients or MCP servers have limitations. Use OS and repository permissions to protect sensitive data.
- Settings can take up to 30 minutes to reach IDEs that already loaded the policy. To verify a change promptly, reload the IDE (in VS Code, use **Developer: Reload Window**) and test both an excluded file and an included file. See GitHub's current [content-exclusion overview](https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/content-exclusion) and [configuration guide](https://docs.github.com/en/copilot/how-tos/configure-content-exclusion/exclude-content-from-copilot).

#### [Troubleshoot common problems with GitHub Copilot](https://learn.microsoft.com/en-us/training/modules/github-copilot-management-and-customizations/5-troubleshoot-common-issues-with-github-copilot)

Troubleshoot by narrowing the symptom first: missing suggestions, file-specific exclusions, and low-quality output point to different checks.

- For missing suggestions, check internet connectivity, update the Copilot extension, verify the IDE is supported, and inspect exclusions when the issue affects only some files. Check [GitHub Status](https://www.githubstatus.com/) for an active service incident.
- If the IDE reports a Copilot server or activation error, confirm the signed-in GitHub account has Copilot access. Sign out and back in to refresh the token; collect IDE logs if the connection problem continues.
- For exclusion behavior, a slashed Copilot status-bar icon and its tooltip can identify a rule affecting the current file. Policy updates may take up to 30 minutes to reach an already-open IDE; reload its exclusion settings to apply the change sooner.
- For weak suggestions, add relevant context with descriptive comments and meaningful names, then refine the prompt. Experiment with the amount of detail rather than assuming longer prompts are always better. Keyboard shortcuts and command names can vary across IDEs and versions; check the current client documentation.
- See GitHub's current [troubleshooting guide](https://docs.github.com/en/copilot/troubleshooting-github-copilot/troubleshooting-common-issues-with-github-copilot) for version-specific diagnostics and fixes.

### [Developer use cases for AI with GitHub Copilot](https://learn.microsoft.com/en-us/training/modules/developer-use-cases-for-ai-with-github-copilot/)

#### [Boost developer productivity with AI](https://learn.microsoft.com/en-us/training/modules/developer-use-cases-for-ai-with-github-copilot/2-boost-developer-productivity)

Copilot can reduce repetitive work and context switching, helping developers focus on higher-level problems. Treat generated code, documentation, tests, and review suggestions as drafts to validate.

- When learning a language or framework, ask for a contextual example and then ask Copilot to explain unfamiliar code or API usage.
- Use in-editor completions and quick API references to stay in the current workflow. Add relevant comments and meaningful names to improve the context available for suggestions.
- Automate routine work such as boilerplate, API scaffolding, configuration, sample data, unit tests, code translation, and refactoring.
- Turn user stories into implementation drafts with related tests, documentation, validation, and error handling. Review the design and generated changes before integrating them.
- Use Copilot to prepare for pull requests, draft constructive review comments, explore alternatives after feedback, and understand merge conflicts; a suggestion does not replace code review.
- Orchestrated workflows can assign draft, review, documentation, and test tasks to different agents. Separate roles can improve coverage but do not guarantee correctness or production readiness.

#### [Align with developer preferences](https://learn.microsoft.com/en-us/training/modules/developer-use-cases-for-ai-with-github-copilot/3-align-with-developer-preferences)

Copilot can adapt assistance to the task and available project context, helping developers work in familiar styles and workflows. Its suggestions remain drafts, not guarantees of correctness, security, or production readiness.

- For unfamiliar languages or frameworks, request idiomatic examples and explanations; in ambiguous situations, compare alternative suggestions.
- Use Copilot to draft unit tests and edge cases, documentation stubs and comments, refactors that follow project conventions, and debugging explanations or diagnostic tests.
- For data-science work, it can help draft statistical functions, data preprocessing, visualizations, and model-evaluation code. Verify that the methods fit the data and question.
- Project context and existing patterns can influence suggestions. Do not interpret stylistic consistency as evidence that the underlying model permanently learned a developer's preferences.
- In-editor assistance can reduce context switching, while larger feature or multi-agent workflows can draft code, tests, and documentation. Review the design, validate behavior, and check security before integrating the result.

#### [AI in the Software Development Lifecycle (SDLC)](https://learn.microsoft.com/en-us/training/modules/developer-use-cases-for-ai-with-github-copilot/4-ai-software-development-lifecycle)

Copilot can assist across the SDLC, but its role differs by phase. It drafts and analyzes work; people remain responsible for requirements, decisions, deployment, and validation.

- Given requirements or user stories, Copilot can draft prototypes, initial code structures, classes, functions, and API designs. It does not directly gather or approve stakeholder requirements.
- During design and development, it can generate boilerplate, suggest patterns and optimizations, and translate code across languages. Check that designs fit the system and that changes preserve behavior.
- For testing and quality assurance, it can draft unit, integration, and end-to-end tests, test data, edge cases, assertions, test pipelines, quality checks, and performance scenarios. Run and review these checks; generated tests do not guarantee coverage.
- For deployment, Copilot can help draft configuration, scripts, and documentation, but it does not itself perform the deployment process.
- During maintenance, use Copilot to explain legacy code or errors, propose bug fixes and refactors, and update documentation; validate suggested changes against expected behavior.
- Orchestrated workflows can separate drafting from review. A review agent can check quality, security, performance, and architectural fit, but agent output is another proposal, not a substitute for human review or a guarantee of release readiness.

#### [Understand limitations and measure impact](https://learn.microsoft.com/en-us/training/modules/developer-use-cases-for-ai-with-github-copilot/5-understand-limitations-measure-impact)

Copilot can produce incorrect, insecure, or context-mismatched suggestions; performance can vary by language and technology, and it may not solve novel architectural problems. Evaluate impact using multiple evidence sources over time.

- Review generated code for correctness, security, fit to requirements, and suitability for the project. Treat suggestions as drafts, especially for niche or rapidly changing technologies and high-level design decisions.
- Usage metrics can show adoption and interaction patterns such as active users, suggestions, and acceptance. They do not by themselves prove productivity, quality, or that Copilot caused a change in outcomes.
- Combine usage data with task-completion and delivery outcomes, code-quality measures, and developer feedback about satisfaction, time saved or wasted, and challenges.
- Use an iterative measurement framework: establish a baseline during evaluation, monitor adoption and enablement, assess broader outcomes during optimization, and continue reviewing as the organization changes.
- Anonymize survey responses and look for trends over time while avoiding survey fatigue. Use the current [Copilot usage metrics reference](https://docs.github.com/en/copilot/reference/copilot-usage-metrics) and [REST API documentation](https://docs.github.com/en/rest/copilot/copilot-usage-metrics); API access depends on enabled policy and authorized permissions.

### [Develop unit tests using GitHub Copilot tools](https://learn.microsoft.com/en-us/training/modules/develop-unit-tests-using-github-copilot-tools/)

#### [Examine Visual Studio Code support for unit testing](https://learn.microsoft.com/en-us/training/modules/develop-unit-tests-using-github-copilot-tools/2-examine-visual-studio-code-support-unit-tests)

Visual Studio Code and C# Dev Kit provide the environment for creating and running C# tests; Copilot can help draft and refine the test code.

- C# Dev Kit supports xUnit, NUnit, and MSTest. Create a test project through **.NET: New Project...** in the Command Palette, then reference the project under test from the test project.
- Use Test Explorer to discover, run, and debug individual tests, groups, or the full suite. Editor play controls can run or debug a test class or method.
- Review results in Test Explorer or editor decorations; stack-trace links can navigate to the failing source location. Search the Command Palette for **Test:** commands and Settings for **Testing** options.
- The unit's .NET 8 baseline is historical: .NET 8 support ended on November 10, 2026. Use a currently supported SDK for new projects; the current [C# Dev Kit testing guide](https://code.visualstudio.com/docs/csharp/testing) lists the extension's requirements and setup.
- A useful workflow is to configure the test environment, generate or refine tests with Copilot, then run and maintain them in the IDE. Generated tests still need review and execution.

#### [Generate unit tests with the GitHub Copilot Chat view](https://learn.microsoft.com/en-us/training/modules/develop-unit-tests-using-github-copilot-tools/3-generate-unit-tests-chat-view)

Use Chat to plan test cases or generate tests in the project's existing framework. Provide behavior and code context, then review and run the proposed tests.

- Use **Ask** to explore test cases, edge conditions, or framework options without editing files. Attach the relevant method, selection, and requirements; switch to **Agent** only when ready to make changes.
- Use `/setupTests` when the project lacks a test framework and needs scaffolding. Use `/tests` in Agent mode to draft tests for the active file or selected code, or describe the task in natural language.
- Include expected behavior, relevant source and representative tests, framework and project conventions, and meaningful boundaries. Don't let Copilot infer every expected result from implementation code; that can encode existing bugs into tests.
- Choose **Default Approvals** when the Agent should ask before invoking tools or terminal commands. Review the diff, then **Keep** or **Undo** changes; build and run the tests and refine them based on the results.
- Reusable `*.instructions.md` files can specify frameworks, naming, Arrange-Act-Assert structure, or parameterized test conventions. Scope instructions to test files with `applyTo` metadata when appropriate.
- Generated tests can miss scenarios or make incorrect assertions. Review their behavior and coverage; passing tests alone do not prove correctness.
- See the current [VS Code guide to testing existing code with AI](https://code.visualstudio.com/docs/agents/guides/test-code-with-ai) for updated interface and workflow details.

#### [Plan and automate test workflows using the Plan and Agent modes](https://learn.microsoft.com/en-us/training/modules/develop-unit-tests-using-github-copilot-tools/4-plan-automate-tests-using-agents)

Choose a Chat agent based on the work: Ask explores, Plan structures multi-step work before edits, and Agent carries out approved tasks across the workspace.

- Use Ask for read-only exploration. Use Plan when scope is ambiguous, spans multiple files, or must account for conventions; it can clarify requirements and produce a reviewable implementation and verification plan before code changes.
- Review and refine the plan, then hand it to Agent for implementation. For a clear, bounded task, Agent can work directly without an intermediate plan.
- Agent can scaffold test projects, create test files, run tests, produce reports, and iterate on failures. Provide relevant code and framework context, choose appropriate tools, and confirm or reject tool and terminal actions.
- Monitor the work and inspect changed files and test results. Agent automation does not replace reviewing the plan, assertions, diffs, or test behavior.
- See the current [VS Code guide to testing existing code with AI](https://code.visualstudio.com/docs/agents/guides/test-code-with-ai) for current Chat and Agent workflows.

#### [Extend tests with ghost text and fix failing tests](https://learn.microsoft.com/en-us/training/modules/develop-unit-tests-using-github-copilot-tools/5-extend-fix-tests-using-github-copilot)

Use the smallest tool that fits the testing task: inline suggestions extend a familiar test pattern, while Chat and Agent workflows help diagnose and repair failures.

- To extend an existing test file, start from a complete test pattern and add a focused comment describing the new scenario. Review the inline ghost-text suggestion, accept with **Tab** or dismiss with **Esc**, then refine and run the test.
- For one failing test, use **Fix Test Failure** from Test Explorer; Copilot receives the test and its output. Review whether the cause is a test setup issue, an incorrect expectation, or an implementation defect before keeping changes.
- Use `/fixTestFailure` in Chat when you need to attach more context or address several failures. Rerun the affected tests to check the proposed changes.
- Agent can monitor a test run and attempt to fix and rerun failures. Confirm tool and terminal actions, inspect its changes, and verify the tests; a green run does not prove that assertions cover the intended behavior.
- Ghost text works best when the file already shows the desired test style and the prompt or comment describes a specific case. Use Chat or Agent for a new test class or broader changes.
- See the current [VS Code guide to testing existing code with AI](https://code.visualstudio.com/docs/agents/guides/test-code-with-ai) for current workflows and review safeguards.

---

## LEARNING PATH 2: [GitHub Copilot Fundamentals Part 2 of 2](https://learn.microsoft.com/en-us/training/paths/gh-copilot-2/) (GH-300)

### [Building applications with GitHub Copilot agent mode](https://learn.microsoft.com/en-us/training/modules/github-copilot-agent-mode/)

#### [Explore the power of autonomous development assistance](https://learn.microsoft.com/en-us/training/modules/github-copilot-agent-mode/3-explore-the-power)

Agent mode can coordinate multi-step changes across a project, use tools and project context, and iterate after errors. Its autonomy does not remove the need to supervise actions and validate the result.

- For a scoped feature, an agent can inspect relevant files, update connected parts of the application, add dependencies or tests when needed, and run suitable checks. Specify the goal and constraints rather than prescribing every edit.
- Agent workflows can draft a change, review it for issues, and refine it before a person accepts it. This is assistance, not proof that the change is secure, production-ready, or free of defects.
- Existing project files and dependencies can help the agent choose compatible commands and patterns. Provide missing business rules and architecture context; poorly documented or specialized logic may be misunderstood.
- If a build or test fails, the agent can inspect the output, attempt a correction, and rerun checks. Review whether the failure came from test setup, an incorrect expectation, or an implementation defect; do not accept a fix solely because the suite turns green.
- Review file changes and proposed terminal actions, adjust or stop the workflow if it drifts, and validate the final behavior before integrating the result.

### [Accelerate development with GitHub Copilot cloud agent](https://learn.microsoft.com/en-us/training/modules/github-copilot-code-agent/)

#### [Understanding and enabling Copilot in the cloud](https://learn.microsoft.com/en-us/training/modules/github-copilot-code-agent/1-understand-enable-github-copilot-code-agent)

Copilot in the cloud delegates scoped development work to a remote environment. The experience and settings have evolved, so verify current plan, policy, repository access, and environment before starting a task.

- Delegated work can address bugs, incremental features, tests, documentation, and technical debt. The agent can create a branch, inspect repository context, commit changes, and prepare work for human review; the exact pull-request flow depends on where the task starts.
- Cloud work is distinct from local IDE agent mode. Current Copilot in the cloud can use a GitHub-hosted cloud sandbox or a GitHub Actions environment; capabilities, session continuity, and setup controls differ by environment.
- Access depends on the current Copilot plan and organization or enterprise policy. For organization repositories, administrators control availability and repository access; users need write access to make changes. Without it, a session is read-only.
- Compute usage and AI-model credits are separate considerations. Compute allowance depends on the selected cloud environment, while AI-credit use varies with model and tokens. Check current [Copilot billing and usage](https://docs.github.com/en/copilot/concepts/billing-and-usage) before budgeting.
- Review the agent's changes and test results before merging. See current guidance for [Copilot in the cloud](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github) and [organization or enterprise access controls](https://docs.github.com/en/copilot/concepts/enterprise/cloud-agent-access).

#### [Security, risks, and limitations of Copilot in the cloud](https://learn.microsoft.com/en-us/training/modules/github-copilot-code-agent/2-security-risks-limitations-copilot-code-agent)

Cloud-agent safeguards reduce risk but do not make delegated work risk-free. Apply repository governance and review the resulting code, workflow changes, and session details.

- Organization and enterprise policies, repository access, branch protections, and write permissions constrain who can delegate work and where changes can go. In the GitHub Actions-based workflow described by the unit, agent branches use the `copilot/` prefix and branch protections still apply.
- The cloud agent uses an isolated environment with a default network firewall. Hidden-character filtering reduces some prompt-injection risk, but it does not eliminate malicious or misleading instructions in repository content.
- Do not assume IDE content-exclusion rules or the public-code matching filter protect cloud-agent work: current GitHub documentation lists these as limitations for the cloud agent. Keep secrets out of task context and use the supported `copilot` environment for any explicitly configured secrets.
- GitHub Actions workflows triggered by agent changes require approval from a write-permission user by default; the person who requested the pull request cannot approve it. Inspect workflow changes and repository protections before allowing workflows to run.
- Workflow limitations depend on the execution environment. GitHub Actions-based tasks are scoped to one repository and one pull request; cloud sandbox sessions can have different capabilities. Check current [agent security guidance](https://docs.github.com/en/copilot/responsible-use/agents), [cloud-agent access controls](https://docs.github.com/en/copilot/concepts/enterprise/cloud-agent-access), and [cloud sandbox documentation](https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/about-cloud-sandboxes).

#### [Assigning, tracking, and troubleshooting Copilot in the cloud](https://learn.microsoft.com/en-us/training/modules/github-copilot-code-agent/3-assign-track-troubleshoot-copilot-code-agent-tasks)

Cloud-agent work can be delegated from an issue and monitored through its branch, pull request, timeline, and session logs. Entry points and exact UI details change, so use current GitHub documentation for operational steps.

- When an issue is assigned, Copilot receives its title, description, existing comments, and supplied instructions. Later issue comments are not included automatically; add new requirements to the agent's pull request or follow-up session.
- A 👀 reaction and linked draft pull request indicate that assignment started. The pull request timeline and session logs show progress; use the session controls to stop or guide work when needed.
- To iterate, mention `@copilot` on the pull request with write access. The agent can continue from review feedback; inspect subsequent commits and rerun checks before accepting them.
- Agent-created pull requests are drafts and require human review. GitHub Actions workflows do not run automatically by default; inspect workflow changes and use **Approve and run workflows** only when appropriate. The requester cannot approve their own agent PR workflow run by default.
- For common issues, verify eligibility, repository policy/access, write permissions, the 👀 reaction and PR timeline, write access for `@copilot` follow-ups, and whether Actions workflows need approval. Use the current [cloud-agent guide](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-github) because some task entry points, approvals, and environments are evolving.

#### [Customizing, extending, and validating Copilot in the cloud](https://learn.microsoft.com/en-us/training/modules/github-copilot-code-agent/4-customize-extend-validate-copilot-code-agent)

For GitHub Actions-based agent sessions, repositories can prepare dependencies before the agent starts and extend its tools with MCP. Validate configuration and generated changes before relying on them.

- Add `.github/workflows/copilot-setup-steps.yml` on the default branch with a single `copilot-setup-steps` job to install required tools or dependencies. The setup workflow runs separately for validation and before the agent starts; these setup steps apply to Actions sessions, not cloud sandboxes.
- Repository MCP configuration can provide tools and data to the cloud agent. Current GitHub documentation supports MCP tools (not prompts or resources); configured tools can run autonomously without per-use approval, so allowlist only the tools needed and prefer read-only access.
- Do not embed credentials in MCP JSON or workflow files. Use appropriately scoped Agents secrets and variables with the required `COPILOT_MCP_` prefix for MCP configuration, following current GitHub secret-handling guidance.
- Validate MCP startup in session logs and confirm expected tools are available. Review third-party servers and their permissions before enabling them; remote servers requiring OAuth are not supported in this configuration.
- Run tests, linters, and security scans on agent pull requests, then inspect sensitive changes manually. Actions workflows do not run automatically by default; approve them only after reviewing the diff and workflow changes. Enforce rulesets and required checks before merge.
- Setup files, MCP access, secrets, firewall rules, and validation are environment- and policy-sensitive. Check current [environment setup](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/customize-the-agent-environment) and [repository MCP configuration](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/configure-mcp-servers) before applying changes.

#### [Responsible use of Copilot in the cloud](https://learn.microsoft.com/en-us/training/modules/github-copilot-code-agent/5-responsible-use-github-copilot-code-agent-github)

Use the cloud agent for scoped development tasks while treating its code and analysis as proposals. Provide enough context to guide the work, but retain human responsibility for privacy, security, and final acceptance.

- Good delegated tasks have a clear problem statement, acceptance criteria, constraints, and useful file or subsystem pointers. Repository instructions can tell the agent how to build, test, and validate changes.
- The agent can help with bug fixes, incremental features, tests, documentation, maintenance, and prototypes. Its quality varies with language coverage, context, task complexity, and the clarity of the requirements.
- A firewall, isolated environment, hidden-character filtering, branch restrictions, and workflow approval gates reduce risk; none guarantees that every prompt injection, insecure change, or data exposure is prevented.
- Cloud-agent content exclusions and public-code matching filters are not reliable safeguards for generated agent work. Avoid putting secrets in task context; use approved secret mechanisms and least-privilege repository access.
- Review and test generated changes, especially security-sensitive code. Check for inaccurate or insecure logic, sensitive information, public-code matches, and applicable legal or regulatory requirements before merging.
- See GitHub's current [responsible-use guidance for agents](https://docs.github.com/en/copilot/responsible-use/agents) and [best practices for cloud-agent tasks](https://docs.github.com/en/copilot/tutorials/cloud-agent/get-the-best-results); controls and limitations vary by agent surface and environment.

### [Introduction to MCP Server](https://learn.microsoft.com/en-us/training/modules/mcp-server/)

#### [Simplify your AI workflow with GitHub MCP Server](https://learn.microsoft.com/en-us/training/modules/mcp-server/2-simplify-workflow)

The Model Context Protocol (MCP) standardizes how AI clients connect to servers that expose tools and data. A server may use local resources, bridge from a local process to a remote service, or run remotely.

- Choose the connection pattern based on where the data and service live: a local server can access local files or databases, bridge to a remote API, or let a client connect directly to a remote server.
- The GitHub-hosted MCP server can reduce local setup such as installing Docker or maintaining configuration files, and can make GitHub integrations available across supported web, desktop, and mobile clients.
- MCP tools extend a client's capabilities; the server does not replace the client, model, or task instructions. The available tools and data depend on server configuration and the user's authenticated permissions.
- Use the smallest trusted set of tools needed for a task. Enterprise and organization policies can control MCP availability for their managed Copilot seats; current support differs by Copilot surface and plan.
- Check GitHub's current [MCP overview](https://docs.github.com/en/copilot/concepts/customizations/mcp) for surface support, authentication, and security details because available servers and setup options evolve.

#### [Configure, connect, and use GitHub MCP Server in VS Code](https://learn.microsoft.com/en-us/training/modules/mcp-server/3-configure-connect)

Connect GitHub MCP Server to VS Code using a hosted endpoint, or run the server locally when the environment requires it.

- In VS Code's guided **MCP: Add Server** flow, select HTTP, enter `https://api.githubcopilot.com/mcp/`, choose user or workspace configuration, and authorize with GitHub OAuth.
- For PAT authentication, send the token as a bearer header and use a password-protected input rather than putting the token directly in configuration. Grant only the scopes required for intended actions and follow enterprise restrictions.
- A local Docker setup requires Docker to be installed and running and uses a PAT; OAuth is not supported for that setup. Check enterprise GitHub Server PAT restrictions with an administrator.
- When setup fails, confirm VS Code is signed in, verify PAT validity and scopes if applicable, check configuration fields and Docker status for local servers, then restart the server or VS Code.
- Current interfaces and authentication options can change. See GitHub's [current IDE setup and troubleshooting guidance](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/copilot-for-common-tasks/use-the-github-mcp-server) and [VS Code MCP documentation](https://code.visualstudio.com/docs/agent-customization/mcp-servers).

#### [Using GitHub MCP Server with Copilot Chat](https://learn.microsoft.com/en-us/training/modules/mcp-server/4-use-github-copilot-chat)

Combining MCP with Copilot Agent mode lets an agent use external tools and context during multi-step work, while clear goals and limits keep the workflow directed.

- In VS Code, select Agent mode and enable the required MCP tools; available tools depend on the configured server and the user's access.
- Agent mode can choose tools, carry out multi-step work, and adapt based on tool results. MCP can extend that work to external data, APIs, and enterprise tools.
- Give the agent a clear goal, relevant background, and boundaries. Limit available tools when appropriate, and ask for a plan summary before significant changes.
- Use prompt files or instructions for repeatable guidance about how an agent should work with MCP servers. Review proposed actions and results; autonomy does not guarantee correctness or safety.
- GitHub's current [IDE guidance for the GitHub MCP Server](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/copilot-for-common-tasks/use-the-github-mcp-server) and [VS Code MCP documentation](https://code.visualstudio.com/docs/agent-customization/mcp-servers) reflect evolving interface labels and capabilities.

### [Leveling up code reviews and pull requests with GitHub Copilot](https://learn.microsoft.com/en-us/training/modules/code-reviews-pull-requests-github-copilot/)

#### [What GitHub Copilot adds to the review process](https://learn.microsoft.com/en-us/training/modules/code-reviews-pull-requests-github-copilot/2-github-copilot-review-process)

Copilot assists reviewers with explanations, suggested changes, and pull request summaries, but people remain responsible for assessing its feedback and the change itself.

- Ask Copilot to explain unfamiliar code or suggest improvements to selected changes; review and adapt its suggestions before including them in feedback.
- Copilot can suggest language-specific improvements, identify potential security issues, draft actionable comments, and help format pull request descriptions or data. Treat findings and suggested fixes as proposals, not guarantees.
- Generate a draft pull request summary to help reviewers understand changes, and use IDE review before opening a pull request where supported. Verify generated descriptions against the actual diff.
- Repository instructions such as `.github/copilot-instructions.md` can describe team review expectations for security, readability, or style. Instructions guide feedback but do not guarantee compliance.
- Copilot reviews consume AI credits for model interactions; GitHub Actions runner usage for agentic pull request review is a separate billing consideration. Usage, included allowances, and runner charges depend on the plan and configuration. See the [current code review guide](https://docs.github.com/en/copilot/concepts/agents/code-review) for details.

#### [Using Copilot as a reviewer in GitHub.com](https://learn.microsoft.com/en-us/training/modules/code-reviews-pull-requests-github-copilot/3-copilot-reviewer-github)

On GitHub.com, request a Copilot review from the pull request's **Reviewers** menu, then assess its feedback alongside human review.

- Copilot posts feedback on relevant code. Read the comments, evaluate suggested fixes, and test changes before committing them; suggestions can be incomplete or incorrect.
- Copilot can help propose fixes for review feedback, while repository instructions can guide its review toward team standards.
- The unit says Copilot reviews never approve a pull request. Current GitHub documentation says Copilot reviews do not count toward required approvals by default, but an explicitly enabled Copilot approval can satisfy that rule. Maintain human oversight and check the applicable repository, organization, and enterprise settings.
- Consult the [current code review documentation](https://docs.github.com/en/copilot/concepts/agents/code-review) for approval behavior, availability, and review limitations.

#### [Catching issues early and automating reviews with Copilot](https://learn.microsoft.com/en-us/training/modules/code-reviews-pull-requests-github-copilot/4-issues-early-automated-reviews-copilot)

Review changes in the IDE before committing, and use automated pull request reviews where consistent coverage across a team is useful.

- IDE reviews can surface potential issues early, but suggestions still need validation and do not replace human sign-off.
- Put repository-wide guidance in `.github/copilot-instructions.md`. Put scoped guidance in `.github/instructions/*.instructions.md` and specify target paths with `applyTo` glob frontmatter.
- Depending on plan and policy, personal settings can request automatic reviews of your pull requests. Repository or organization administrators can configure active branch rulesets to request Copilot reviews for selected branches and repositories.
- Combine automated feedback with appropriate tests, code scanning, review requirements, and conversation resolution rules. A requested review does not itself prove correctness or guarantee an approval.
- More automatic reviews can increase AI-credit usage and, for agentic PR reviews, runner usage. Review current [automatic review and billing guidance](https://docs.github.com/en/copilot/concepts/agents/code-review) because settings and eligibility evolve.

### [Using GitHub Copilot with JavaScript](https://learn.microsoft.com/en-us/training/modules/introduction-copilot-javascript/)

### [Using GitHub Copilot with Python](https://learn.microsoft.com/en-us/training/modules/introduction-copilot-python/)

I did not study these JavaScript and Python units while preparing for the certification.

## Certificate Achieved

### GH-300: GitHub Copilot

Earned December 14, 2026 · Expires December 15, 2027

[Verify this credential on Microsoft Learn](https://learn.microsoft.com/api/credentials/share/en-us/UdaraAlwis/F1C65E26AD6E75C?sharingId=8685C529B6F98499)

![GH-300 GitHub Copilot certificate awarded to Udara Alwis on December 14, 2026](Certificate/gh-300-github-copilot-certification-2026.png)

That's all the notes, good luck with the GH-300 exam! ^_^

-Udara Alwis

CONTINUATION PROMPT FOR LLM

I completed this Microsoft Learn unit: [PASTE EXACT UNIT URL]

Continue the GH-300 study notes and quiz incrementally. If I provide multiple URLs, handle each completed unit separately. Before editing:

- Verify each exact URL resolves to one completed Learn unit, not just a module overview, exercise, or knowledge check. Read the authoritative unit content. If it is inaccessible or its content cannot be verified, ask me for the text instead of guessing.
- Recheck the current [GH-300 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-300) for relevant objectives. Verify changing product, plan, billing, and interface details against current official GitHub or Microsoft documentation; distinguish current guidance from older Learn wording where they differ.

Then make only changes supported by the completed unit:

- Add concise, plain-language notes with focused hyphen bullets under the matching module in `GH-300/README.md`. Do not mark an entire module complete based on one unit. Update the completed-unit coverage list.
- Add an appropriate number of original questions for each completed unit in `GH-300/Training Quiz/src/questions.ts`. Use exact unit URLs in every question, standalone decision scenarios, useful rationales for correct and plausible incorrect choices, and formats suited to the learning objective. Use fewer questions for narrow units and more for broad or especially important content; do not force a fixed count.
- Use only supported formats: `single-select`, `multiple-select`, `true-false`, `ordering`, `matching`, `dropdown`, `yes-no`, and `hot-area`. Ordered answers must use sequence indexes. Row-based formats must include `rows` and one correct choice index per row. Do not force an order onto independent actions or invent workflows not in the source.
- Never mention the Learn unit, source wording, or the learner in question prompts. Do not use copied exam items, remembered or leaked questions, dumps, or community-reported “actual exam” questions. Do not claim a guaranteed official exam format mix.
- Follow the existing question schema and tests. Add focused answer-key and exact-URL regression assertions in the existing test file. Preserve every existing question ID and the `gh-300-github-copilot-quiz-progress-v1` localStorage key so saved mastery remains valid.
- Update the quiz README's bank totals only after measuring the actual exported question count and distinct unit URLs; do not trust a stale documented total.
- Preserve the unit picker, mixed practice, question-type practice, progress-based practice for incorrect and unanswered questions, per-question timer (starts when a question opens and stops on submission), randomized answer choices where supported, keyboard accessibility, responsive layout, and GH-300-only browser progress. Keep semantically fixed choices such as true/false and yes/no in their meaningful order.
- Do not add content from unfinished units or make unrelated UI changes.

From `GH-300/Training Quiz`, run `npm test`, `npm run build`, and `npm run lint`. If you change UI behavior, verify the affected flow at desktop and mobile sizes without overwriting the user's saved browser progress. Report what changed, the verified question/unit totals, and which checks passed.
