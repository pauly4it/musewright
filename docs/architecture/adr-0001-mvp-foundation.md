# ADR 0001: MVP Foundation Stack

Date: 2026-06-21

## Status

Accepted for first implementation slice.

## Context

Musewright needs to start as a local-first personal writing app while preserving seams for V1/V1+/V2 features: provider-neutral AI actions, canon/research linking, issue evidence, backup/restore, home-server deployment, and eventual SaaS readiness.

The repo begins from planning artifacts only, so the first implementation should create a runnable foundation without blocking on package installation or external services.

## Decision

Begin with a dependency-light local web app:

- Node HTTP server;
- Node built-in SQLite for the local operational database;
- static browser UI with modular JavaScript;
- portable data directory configured by `MUSEWRIGHT_DATA_DIR`;
- package boundaries under `apps/` and `packages/` matching the planned architecture.

The durable schema includes MVP-adjacent tables for projects, manuscript nodes, scene metadata, canon entities, links, research notes, arc records, AI actions, AI output dispositions, issues, and audit events.

## Consequences

- The app is runnable immediately with the installed Node runtime.
- The first slice can be smoke-tested without network access.
- Node's built-in SQLite is experimental in Node 25, so this is acceptable for the MVP foundation but should be revisited before depending on it for a polished V1 release.
- React/Fastify/Drizzle can still be introduced later because the domain boundaries are already separated.
