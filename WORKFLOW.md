# WORKFLOW.md — FE-03: The AI-Assisted Workflow Drill

## The Two Prompts

**Round 1 (vague):** "make me a react settings form" — one sentence, no context, no constraints, submitted cold with no follow-up.

**Round 2 (careful):** A precise prompt naming the exact fields (Full Name, Email, Notification Preference dropdown), explicit validation rules, accessibility requirements, and a verification step instructing the AI to write the component, then write tests, then run them and confirm they pass. This was run in a fresh session, on a separate branch created directly from `main`, so round 1's context couldn't leak into round 2's output.

## Correctness

Round 1 technically "worked" — it built, and lint passed — but it solved a problem I never asked for. Instead of a settings form, I got six sections (Profile, Account Security, Notifications, AI Settings, Appearance, Privacy) spread across 16 files, with toast notifications, localStorage persistence, and JSON export/import. None of that was requested. Correctness here is misleading: the code runs, but it doesn't match intent, which means "passing" isn't the same as "right."

Round 2 produced exactly the three fields I specified, with validation matching my stated rules. It was verified with an automated test suite (4/4 passing) covering rendering, blur validation, disabled/enabled submit state, and successful submission — then confirmed again manually in the browser.

One concrete mistake I caught: in Round 1, the AI silently added a JSON export/import feature and localStorage persistence that I never requested and that weren't implied by "settings form" — I only noticed this by reading through all 16 files, not from the build or lint output, which both passed cleanly despite the scope creep.

## Accessibility

Round 1 didn't address accessibility at all since I never mentioned it — another symptom of a vague prompt letting the AI guess priorities. Round 2 explicitly required accessible labels and error messaging, and the rendered form ties labels to inputs correctly and surfaces validation errors on blur rather than silently failing.

## Edge Cases

Round 1's over-scoping created its own edge cases I didn't ask for or review — JSON import/export logic, for instance, is a feature surface I now have to reason about even though I only wanted a form. Round 2 handled the edge case I actually specified: invalid email input on blur, and a submit button that stays disabled until all fields are valid.

## Review Effort

This is where the real lesson lives. Round 1 felt fast to prompt but expensive to review — 16 files of unrequested functionality meant more surface area to read, understand, and decide whether to keep or strip out. Round 2 felt slower up front, since I had to write a detailed prompt and wait through a verification step, but it was faster end-to-end: less code, all of it relevant, and I could trust it because tests already confirmed it worked before I even opened the browser.

## Takeaway

A vague prompt doesn't save time — it just moves the cost from prompting to reviewing. Being specific and requiring verification up front produced smaller, correct, and trustworthy output with far less cleanup work.


