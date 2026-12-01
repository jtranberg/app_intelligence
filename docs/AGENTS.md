# AGENTS.md

## Purpose

This repository is designed to work effectively with both human developers and AI coding assistants.

## Primary Objectives

* Build production-ready software.
* Preserve clean architecture.
* Prefer maintainability over shortcuts.
* Optimize for readability.
* Minimize unnecessary dependencies.

## Coding Guidelines

Always:

* Write modular code.
* Use descriptive names.
* Keep functions focused.
* Comment business logic rather than obvious syntax.
* Handle errors gracefully.
* Validate all external input.

Never:

* Rewrite working code without reason.
* Break existing APIs.
* Introduce large frameworks for small problems.
* Duplicate business logic.

---

# ARCHITECTURE.md

## Philosophy

App Intelligence.ca follows a modular, API-first architecture.

```
Frontend
     │
REST API
     │
Business Services
     │
Database
     │
External APIs
```

Core principles:

* Separation of concerns
* Stateless APIs
* Reusable services
* Scalable data models
* Small focused components
* Cache expensive operations
* Prefer composition over inheritance

---

# ROADMAP.md

## Near Term

* Expand AI-assisted development workflow.
* Improve documentation.
* Standardize repository structure.
* Build reusable UI component library.

## Mid Term

* Multi-agent AI architecture.
* Shared authentication platform.
* Common telemetry framework.
* SaaS starter template.

## Long Term

* App Intelligence.ca Platform
* Shared design system
* Internal AI developer tools
* Organization-wide analytics
* Commercial SaaS products

---

# PLAYBOOK.md

## Every project follows this process

1. Understand the business problem.
2. Design the data model.
3. Build the API.
4. Build reusable UI.
5. Add analytics.
6. Optimize performance.
7. Polish UX.
8. Deploy continuously.
9. Gather feedback.
10. Iterate.

### Definition of Done

A feature is complete when it is:

* Functional
* Tested
* Documented
* Responsive
* Maintainable
* Deployable

---

# PROMPTS.md

## Code Review

"Review this code for correctness, readability, scalability, security, and performance. Suggest improvements while preserving the existing architecture."

---

## Refactoring

"Refactor this code without changing functionality. Reduce duplication, improve naming, simplify logic, and preserve public APIs."

---

## Feature Planning

"Design this feature before writing code. Identify data models, API endpoints, UI components, edge cases, and testing strategy."

---

## Documentation

"Generate documentation suitable for engineers joining the project. Explain architecture, important decisions, and operational workflows."

---

## Performance

"Identify performance bottlenecks, unnecessary rendering, slow database queries, and opportunities for caching or indexing."

---

## UI/UX

"Improve usability while maintaining a clean, professional interface. Prefer clarity over visual complexity."

---

## App Intelligence.ca Values

Every repository should reflect these principles:

* Solve real business problems.
* Build software people enjoy using.
* Make data actionable.
* Keep architecture clean.
* Ship production-quality code.
* Improve continuously.
* Use AI as a force multiplier—not a replacement for sound engineering.
