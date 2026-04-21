# Copilot Instructions

## Core Principles
- **DRY** (Don't Repeat Yourself): Never duplicate logic. Extract reusable functions, hooks, constants.
- **KISS** (Keep It Simple, Stupid): Prefer simple, readable solutions over clever ones.
- **YAGNI** (You Aren't Gonna Need It): Don't add functionality until it's needed.
- **SOLID**: Follow Single Responsibility, Open/Closed, Liskov, Interface Segregation, Dependency Inversion.
- **Fail Fast**: Validate inputs early, throw meaningful errors immediately.

## Code Style
- Functions must do ONE thing only. If it does more — split it.
- Max function length: 30 lines. Max file length: 300 lines.
- No magic numbers or strings — always use named constants.
- Prefer immutability: `const` over `let`, avoid mutation.
- Early returns over deep nesting.

## Naming
- Variables/functions: camelCase, descriptive (`getUserById`, not `getU`).
- Boolean variables: prefix with `is`, `has`, `can` (`isLoading`, `hasError`).
- Constants: UPPER_SNAKE_CASE.
- Avoid abbreviations unless universally known (e.g., `id`, `url`).

## Error Handling
- Always handle async errors with try/catch or .catch().
- Never silently swallow errors (`catch(e) {}`  is forbidden).
- Always log errors with context.

## Comments & Docs
- Code should be self-documenting. Comment WHY, not WHAT.
- Add JSDoc/TSDoc for all public functions and interfaces.
- No commented-out code in commits.

## Testing
- Write tests alongside new code (TDD preferred).
- Each function must have unit tests for edge cases.
- Tests must be readable as documentation.

## Security
- Never hardcode secrets, tokens, passwords.
- Always sanitize user input.
- Use parameterized queries (no SQL injection risks).
- Validate on both client and server.

## Performance
- Avoid premature optimization, but don't write obviously slow code.
- Prefer lazy loading for heavy modules.
- Memoize expensive computations.