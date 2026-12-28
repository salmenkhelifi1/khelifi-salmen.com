export type SetupStep = {
  number: number;
  title: string;
  /** What I do and why, in plain words. */
  body: string;
  /** Text the reader copies. Line breaks are kept. */
  template: string;
  /** Label above the template, and the name sent with the copy event. */
  templateName: string;
};

export const setupSteps: SetupStep[] = [
  {
    number: 1,
    title: "Give the agent a rules file",
    body: "Every repo gets one short file the agent reads before it does anything. Claude Code looks for CLAUDE.md and Codex looks for AGENTS.md, so I keep the rules in AGENTS.md and make CLAUDE.md point to it. When an agent makes the same mistake twice, the fix goes in this file.",
    templateName: "AGENTS.md starter",
    template: `# AGENTS.md

## Project
One paragraph: what this app does and who uses it.

## Commands
- Install:
- Run locally:
- Tests:
- Lint and type check:

## Where things live
- Pages and screens:
- API:
- Database schema and migrations:

## Rules
- Read the code you are about to change before you change it.
- Reuse what is already in the repo. Ask before adding a package.
- Change only what the task needs. Report other problems, do not fix them.
- Never weaken a test, a type or a lint rule to make something pass.
- Never print, log or commit a secret.
- If you cannot confirm something from the code, write UNKNOWN.

## Done means
Tests, lint and type check pass, and you show me the output.`,
  },
  {
    number: 2,
    title: "Write the spec before the code",
    body: "A vague request gives you code that looks finished and does the wrong thing. I have one agent turn the request into a short spec, and I read that spec before any code exists. Fixing a sentence takes a minute. Fixing the wrong feature takes a day.",
    templateName: "Spec prompt",
    template: `Do not write code yet. Turn this request into a one-page spec.

Request: <your request>

Read the parts of the repo this touches first, then write:
1. What the user can do when this is finished.
2. What is out of scope.
3. Numbered acceptance criteria. Each one must be checkable by a test or by a person following steps.
4. The files you expect to change, and why.
5. What could break, including permissions and existing data.
6. Questions you cannot answer from the code. Ask me. Do not guess.`,
  },
  {
    number: 3,
    title: "One agent, one task, one branch",
    body: "I run several agents at once, and two agents in the same folder overwrite each other. Git worktrees solve that: each task gets its own folder and its own branch, and they all share one repo.",
    templateName: "Worktree commands",
    template: `# start a task in its own folder and branch
git fetch origin
git worktree add -b feat/booking-reminders ../myapp-reminders origin/main

# open your agent inside ../myapp-reminders

# when the branch is merged
git worktree remove ../myapp-reminders`,
  },
  {
    number: 4,
    title: "Build against the spec",
    body: "The builder gets the spec and nothing else to interpret. Asking for the failing test first matters most, because a test written after the code tends to confirm whatever the code already does.",
    templateName: "Build prompt",
    template: `Implement the spec below on this branch.

<paste the spec>

For each acceptance criterion:
1. Write a test that fails because the feature is missing. Run it and show me the failure.
2. Write the smallest change that makes it pass.
3. Run the tests for that area again.

Commit after each criterion. If the spec is wrong or impossible, stop and tell me instead of working around it.`,
  },
  {
    number: 5,
    title: "Review with agents that did not write it",
    body: "The agent that wrote the code will defend it. I start new sessions for review, each with one job: correctness, security, and the screens on phone and desktop. They report problems and never edit the code themselves.",
    templateName: "Review prompt",
    template: `You are reviewing a branch you did not write. Do not edit any file.

Compare this branch with origin/main and read the changed files in full.

Check, in this order:
1. Does it meet every acceptance criterion in the spec?
2. For each endpoint or query it adds or changes: who can call it, and do we check that they own the data?
3. What happens on bad input, a double click, a retry or a slow network?
4. Did any test get weaker, skipped or deleted?

Each finding needs a file, a line, and the exact steps that make it fail. No file and line means you leave it out.

End with PASS or CHANGES NEEDED.`,
  },
  {
    number: 6,
    title: "Block the dangerous actions",
    body: "A rule in a text file is a request, and sooner or later an agent will miss it. Anything that would really hurt gets blocked by the tools. In my setup a hook checks commands before they run and refuses a direct push to main.",
    templateName: "Safety checklist",
    template: `Before an agent works on a repo with real users:

[ ] main is protected: changes arrive by pull request only
[ ] the agent uses a development database, never production
[ ] production keys are not on the machine the agent runs on
[ ] tests cannot send real emails, messages or payments
[ ] deleting data, running migrations and deploying need a human yes
[ ] there is a recent backup, and someone has restored it once`,
  },
  {
    number: 7,
    title: "Ask for proof, then decide yourself",
    body: "Agents say \"done\" with the same confidence whether it works or not. I ask for the evidence, open the feature myself, and only then approve it. The release stays a human decision.",
    templateName: "Proof prompt",
    template: `Before I approve this, show me:

1. Each acceptance criterion, with the test or the steps that prove it.
2. The real output of the tests, lint and type check on the last commit.
3. Anything you did not test. Write NOT VERIFIED next to it.
4. How to undo this change if it breaks in production.

Do not summarise results you did not run.`,
  },
];
