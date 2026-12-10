## ADDED Requirements

### Requirement: Lint Configuration and Script

The project SHALL provide an ESLint configuration compatible with Next.js 15 and a `lint` npm script, and the codebase MUST pass lint with no errors.

#### Scenario: Lint runs

- **WHEN** `npm run lint` is executed
- **THEN** it completes with zero lint errors

### Requirement: Baseline Type Safety

The project MUST typecheck cleanly with `npm run typecheck`. Any pre-existing type error (for example the booking `reference` field mismatch) SHALL be fixed as part of this change.

#### Scenario: Typecheck passes

- **WHEN** `npm run typecheck` runs
- **THEN** it exits successfully with no errors

### Requirement: Automated Unit Tests

Core library logic SHALL have automated unit tests: pricing, validation schemas, datetime/formatting, WhatsApp message building, structured data output and legal document selection.

#### Scenario: Domain logic covered

- **WHEN** `npm test` runs
- **THEN** tests covering pricing, validation, formatting, WhatsApp and structured data pass

### Requirement: Accessibility Component Tests

Accessibility-critical components (modal focus trap, language switcher keyboard navigation) SHALL have automated component tests.

#### Scenario: Modal focus trap tested

- **WHEN** the component test suite runs
- **THEN** it verifies focus is trapped and restored for the modal

#### Scenario: Keyboard navigation tested

- **WHEN** the component test suite runs
- **THEN** it verifies arrow/Escape behavior of the language switcher

### Requirement: Shared Client/Server Validation

Client-side form validation SHALL reuse the same zod schemas as the server (or a derived subset) so validation rules cannot drift.

#### Scenario: One source of truth

- **WHEN** a validation rule changes in `src/lib/validation.ts`
- **THEN** the client form behavior changes with it, without editing duplicated regexes

### Requirement: Continuous Integration

A CI workflow SHALL run typecheck, lint, tests and a production build on pull requests and on the main branch.

#### Scenario: PR checks

- **WHEN** a pull request is opened
- **THEN** CI runs `typecheck`, `lint`, `test` and `build` and reports pass/fail
