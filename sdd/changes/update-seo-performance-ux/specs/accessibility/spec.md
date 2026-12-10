## ADDED Requirements

### Requirement: Accessible Modal Dialogs

Every modal dialog SHALL be labelled, trap keyboard focus while open, place initial focus inside the dialog, restore focus to the triggering element on close, and close on Escape.

#### Scenario: Focus is trapped

- **WHEN** a modal is open and the user presses Tab repeatedly
- **THEN** focus cycles within the dialog and never reaches the page behind it

#### Scenario: Focus is restored

- **WHEN** the modal closes
- **THEN** focus returns to the element that opened it

#### Scenario: Initial focus

- **WHEN** the modal opens
- **THEN** focus moves to the dialog or its first focusable element

### Requirement: Keyboard-Operable Language Switcher

The language switcher dropdown SHALL be fully operable by keyboard, including opening, moving through options with Arrow keys/Home/End, selecting with Enter/Space, and closing with Escape.

#### Scenario: Arrow navigation

- **WHEN** the language menu is open and the user presses ArrowDown
- **THEN** the next language option receives focus and `aria-selected` reflects the active option

#### Scenario: Escape closes

- **WHEN** the menu is open and the user presses Escape
- **THEN** the menu closes and focus returns to the trigger

### Requirement: Decorative Icons Hidden From Assistive Technology

Icons that convey no information beyond adjacent text SHALL be marked `aria-hidden="true"` (or rendered through a wrapper that does so). Icons that are the only label for a control MUST have an accessible name instead.

#### Scenario: Inline decorative icon

- **WHEN** a check/arrow/star icon is rendered next to text
- **THEN** it is hidden from the accessibility tree

#### Scenario: Icon-only control

- **WHEN** a button contains only an icon
- **THEN** it has an accessible name via `aria-label`

### Requirement: Accessible Form Errors

Form fields SHALL expose validation state to assistive technology using `aria-invalid` and `aria-describedby`, and error/success messages SHALL be announced through an appropriate live region.

#### Scenario: Invalid field is described

- **WHEN** a required booking field fails validation
- **THEN** the input has `aria-invalid="true"` and `aria-describedby` pointing at the error message

#### Scenario: Error is announced

- **WHEN** submission fails
- **THEN** the error container has `role="alert"` (or `aria-live="assertive"`) so screen readers announce it

### Requirement: Text Contrast

Body and secondary text SHALL meet WCAG 2.1 AA contrast (at least 4.5:1 for normal text, 3:1 for large text) against the dark background.

#### Scenario: Secondary text contrast

- **WHEN** low-opacity utility classes (for example `text-white/40` or `/45`) are used for readable copy
- **THEN** they are raised to a value that meets AA, or the text is treated as decorative only

### Requirement: Localized Error and Not-Found Screens

The route error boundary and not-found page SHALL display localized text; no hardcoded untranslated labels remain.

#### Scenario: Error reset is localized

- **WHEN** an error boundary is shown in a non-Turkish locale
- **THEN** the reset/retry button label is translated

### Requirement: Reduced Motion

All animation SHALL respect `prefers-reduced-motion: reduce`; when reduced motion is requested, transitions are removed or minimized.

#### Scenario: Reduced motion honored

- **WHEN** the user prefers reduced motion
- **THEN** reveal, hero, route and number animations render their final state without motion
