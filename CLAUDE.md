# Project Guidelines & Context

## Project Overview
This repository is dedicated to the **FlyRank AI Engineering Internship Capstone** project within the **Frontend AI Engineering Track** (Capstone Project TBD).

## Tech Stack & Core Technologies
- **HTML5**: Semantic, accessible markup.
- **CSS3**: Modern, clean, and responsive styling.
- **JavaScript**: ES6+ vanilla JavaScript for interactive logic and AI component integration.

## Development Preferences & Principles
- **Clean & Readable Code**: Write simple, intuitive code. Avoid unnecessary complexity, bloated frameworks, or over-engineering.
- **Well-Commented**: Include clear, meaningful comments explaining non-obvious logic, key functionality, and code structure.
- **Modern Aesthetics**: Prioritize polished visual presentation, good typography, and smooth UX interactions.
- **Maintainability**: Keep functions focused, components modular, and variable names descriptive.

## AI-Assisted Workflow Rules (from FE-03)

- **Scope every prompt explicitly**: List every field, section, or behavior the output should contain. An unscoped prompt ("make me a settings form") does not default to minimal — it defaults to over-built. A vague prompt produced 16 files and six unrequested sections instead of one form.
- **Require a verification step in the prompt itself**: Every AI-assisted task should explicitly instruct "write it, then write tests, then run them" before the work is considered done. Do not accept AI output as correct just because it builds or lints cleanly — a build passing is not the same as behavior matching intent.
- **Keep AI sessions independent when comparing approaches**: Run each version in a fresh session, branched directly from the same base (e.g., `main`), never from a previous round's branch. Carried-over context contaminates the comparison and hides how much the prompt itself mattered.
- **Form components must validate on blur and disable submit until valid**: Confirmed via round 2 — this is the expected interaction pattern for any settings/input form in this project, not just this component.
