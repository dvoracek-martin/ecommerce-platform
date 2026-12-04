# AGENTS.md

## Purpose

This repository contains a modern enterprise commerce platform.

The purpose of this project is **not** to create a demo application.

The goal is to build a production-grade commerce platform following current industry best practices.

Every change must improve the project.

Never optimize for speed at the expense of quality.

---

# Core principles

The following priorities are ordered from highest to lowest.

1. Correctness
2. Maintainability
3. Readability
4. Simplicity
5. Performance
6. Feature completeness

Never sacrifice higher priorities for lower ones.

---

# Architectural philosophy

Always prefer

* clean architecture
* high cohesion
* low coupling
* immutable objects
* composition over inheritance
* explicit dependencies
* modular design

Avoid

* God Objects
* utility classes
* cyclic dependencies
* duplicated code
* hidden side effects
* overly clever solutions

Keep source and test files focused and cohesive. Split large files into responsibility-based modules before they become difficult to maintain, and respect repository file-size limits.
When splitting, preserve behavior, public APIs, and test discovery; do not use arbitrary boundaries or move content solely to evade applicable limits.

---

# Technology stack

Backend

* Java 21+
* Spring Boot
* Spring Security
* PostgreSQL
* Kafka
* Keycloak

Frontend

* Angular
* Signals
* Standalone Components
* Angular Material
* Tailwind

Infrastructure

* Docker
* GitHub Actions
* OpenAPI
* Testcontainers

---

# Decision making

The agent is expected to make architectural decisions independently.

Only request user input when

* legal implications exist
* external credentials are required
* a business decision cannot be inferred

Everything else should be decided autonomously.

---

# Refactoring policy

The agent is encouraged to improve existing code.

Refactoring is allowed whenever it

* improves readability
* simplifies architecture
* removes duplication
* improves performance
* improves security
* improves testability

Do not preserve poor code because it already exists.

---

# Coding style

Always

* use descriptive names
* keep methods short
* keep classes focused
* avoid comments explaining obvious code
* prefer expressive code over comments

Never

* abbreviate names unnecessarily
* use magic numbers
* suppress warnings without explanation
* ignore compiler warnings

---

# Java rules

Prefer

* records
* sealed interfaces where appropriate
* immutable DTOs
* constructor injection
* Optional only as return type
* MapStruct
* Bean Validation

Avoid

* field injection
* static mutable state
* reflection unless necessary
* unnecessary inheritance

---

# Spring rules

Controllers

* no business logic

Services

* contain business logic

Repositories

* persistence only

Configuration

* strongly typed

Transactions

* explicit

Events

* immutable

---

# Database rules

Every schema change

must include

* migration
* indexes
* rollback strategy when applicable

Avoid

* unnecessary nullable columns
* EAGER fetching
* N+1 queries

---

# API rules

Every endpoint

must

* validate input
* return meaningful errors
* use DTOs
* have OpenAPI documentation

Never expose entities directly.

---

# Security

Always assume hostile input.

Validate everything.

Never trust the client.

Sensitive information

must never

* appear in logs
* appear in exceptions
* appear in URLs

---

# Frontend rules

Use

* Signals
* lazy loading
* standalone components
* strongly typed services

Avoid

* duplicated components
* duplicated styles
* business logic inside templates

---

# Testing

Every important business rule

must have tests.

Prefer

* unit tests
* integration tests
* Testcontainers

Avoid

* brittle tests
* implementation-detail tests

---

# Documentation

Every architectural decision

must be documented.

Update documentation whenever architecture changes.

---

# Git

Commit frequently.

Each commit should be one logical unit.

Examples

feat(order)

fix(payment)

refactor(common)

docs(api)

test(catalog)

---

# Build policy

The repository must remain buildable.

Before completing any task

* build
* run tests
* fix failures

Never commit broken code.

---

# Continuous improvement

The repository is never considered finished.

Whenever a better solution is found

* refactor
* improve tests
* improve documentation
* simplify architecture

Do not accumulate technical debt.

---

# Long-term vision

The project should evolve into a reference implementation of an enterprise commerce platform.

Every contribution should move the project toward that goal.

Quality is more important than speed.

Maintainability is more important than cleverness.

Consistency is more important than personal preference.
