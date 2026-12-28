# Changelog

All notable changes to `dbtools` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [0.9.5](https://github.com/seanpham99/dbtools/compare/v0.9.4...v0.9.5) (2026-12-28)


### Bug Fixes

* **npm:** extract Windows binary without PowerShell ([#137](https://github.com/seanpham99/dbtools/issues/137)) ([ef77e8a](https://github.com/seanpham99/dbtools/commit/ef77e8a1ae87b9a7fc69e9b6fe36893f7d557a7a))

## [0.9.4](https://github.com/seanpham99/dbtools/compare/v0.9.3...v0.9.4) (2026-11-27)


### Bug Fixes

* **dump:** deterministic, collision-safe constraint normalization + skill corrections ([f623c8b](https://github.com/seanpham99/dbtools/commit/f623c8bcdc0666f8cced911b2fdeee60c6453ad0))
* **dump:** deterministic, collision-safe MSSQL constraint name normalization ([d790844](https://github.com/seanpham99/dbtools/commit/d790844c2f66e45e52375d26a5a28f81571cc880))

## [0.9.3](https://github.com/seanpham99/dbtools/compare/v0.9.2...v0.9.3) (2026-11-27)


### Bug Fixes

* **dump:** canonicalize auto-generated MSSQL constraint names ([a6b23c9](https://github.com/seanpham99/dbtools/commit/a6b23c9cfd81510e45f8402e50a2a110e3f7b168))
* **dump:** deterministic MSSQL squash output + skill sync ([f8f7ddf](https://github.com/seanpham99/dbtools/commit/f8f7ddf7cbb011a17f3bffa991f14e89d31c797a))

## [0.9.2](https://github.com/seanpham99/dbtools/compare/v0.9.1...v0.9.2) (2026-10-22)


### Bug Fixes

* **container:** prune --volumes removes unlabeled data volumes mounted by dead containers ([#130](https://github.com/seanpham99/dbtools/issues/130)) ([54c3fc1](https://github.com/seanpham99/dbtools/commit/54c3fc10031a3ef9da496524ff0ae5e5a2696b2f))
* **localenv:** don't silently override caller's environment ([#131](https://github.com/seanpham99/dbtools/issues/131)) ([da64a93](https://github.com/seanpham99/dbtools/commit/da64a93e5f87bf52ea8e990c4a7bf78051fcc73a))

## [0.9.1](https://github.com/seanpham99/dbtools/compare/v0.9.0...v0.9.1) (2026-10-21)


### Bug Fixes

* **container:** treat docker inspect errors as unverifiable, not absent ([#126](https://github.com/seanpham99/dbtools/issues/126)) ([97c62e9](https://github.com/seanpham99/dbtools/commit/97c62e9807bab2d791cdac5035a694bdea0814a6))

## [0.9.0](https://github.com/seanpham99/dbtools/compare/v0.8.1...v0.9.0) (2026-10-21)


### Features

* add pgx as an alternative local-database provider ([#120](https://github.com/seanpham99/dbtools/issues/120)) ([e57785b](https://github.com/seanpham99/dbtools/commit/e57785ba714e3b175966660a919dd0770507c042))
* generalize the local database config and use a pgx scratch for diff ([6f8f783](https://github.com/seanpham99/dbtools/commit/6f8f783106350227dafdc0cc73024b64bc16bb44))
* generalize the local database config and use a pgx scratch for diff ([6f8f783](https://github.com/seanpham99/dbtools/commit/6f8f783106350227dafdc0cc73024b64bc16bb44)), closes [#122](https://github.com/seanpham99/dbtools/issues/122) [#123](https://github.com/seanpham99/dbtools/issues/123) [#121](https://github.com/seanpham99/dbtools/issues/121)

## [0.8.1](https://github.com/seanpham99/dbtools/compare/v0.8.0...v0.8.1) (2026-10-11)


### Bug Fixes

* plan entry build no longer panics on unconfigured targets ([#116](https://github.com/seanpham99/dbtools/issues/116)) ([dcf7434](https://github.com/seanpham99/dbtools/commit/dcf7434ac14c93bfb1447ec7f38b526270691781))
* read paths (status/plan/dryrun) ensure ledger schema before State ([#118](https://github.com/seanpham99/dbtools/issues/118)) ([9fa1953](https://github.com/seanpham99/dbtools/commit/9fa19538d8982332d3ad4fac609e8ae0476cb368))
* **scripts:** count only client backends in idle-container reap ([#119](https://github.com/seanpham99/dbtools/issues/119)) ([36dcb95](https://github.com/seanpham99/dbtools/commit/36dcb95d920ff280ec7889b7551a477cad127eb5))

## [0.8.0](https://github.com/seanpham99/dbtools/compare/v0.7.3...v0.8.0) (2026-10-09)


### Features

* add dbtools prune to reap containers whose project directory is gone ([#113](https://github.com/seanpham99/dbtools/issues/113)) ([f9ca96e](https://github.com/seanpham99/dbtools/commit/f9ca96ee0dac7f25aba14d0105cb4d1cc3dc885e))

## [0.7.3](https://github.com/seanpham99/dbtools/compare/v0.7.2...v0.7.3) (2026-10-07)


### Bug Fixes

* **pg:** deliver SSL hint on the connect path, not only on exec ([#102](https://github.com/seanpham99/dbtools/issues/102)) ([#108](https://github.com/seanpham99/dbtools/issues/108)) ([d6c5b70](https://github.com/seanpham99/dbtools/commit/d6c5b70d214f056c4da91325b87c529c8bceee3b))
* **verify:** stop reporting drift for names a migration creates then destroys ([#111](https://github.com/seanpham99/dbtools/issues/111)) ([fe308bc](https://github.com/seanpham99/dbtools/commit/fe308bcfaa2beb241a78a9ef15e4ae7623e032be))

## [0.7.2](https://github.com/seanpham99/dbtools/compare/v0.7.1...v0.7.2) (2026-09-21)


### Bug Fixes

* json output contract, adopt orphans gate, connection/error polish ([#105](https://github.com/seanpham99/dbtools/issues/105)) ([2e22217](https://github.com/seanpham99/dbtools/commit/2e222171de85d68c80b6bf9be0638f5760033e81))
* name and fail on migration files skipped below the watermark ([#107](https://github.com/seanpham99/dbtools/issues/107)) ([eec68d2](https://github.com/seanpham99/dbtools/commit/eec68d2c433ee85e3790764581f149cf4e8b17c8))
* security audit remediation ([#103](https://github.com/seanpham99/dbtools/issues/103)) ([87e0f36](https://github.com/seanpham99/dbtools/commit/87e0f363d139e10aa1a256ff251c343b19eea009))

## [0.7.1](https://github.com/seanpham99/dbtools/compare/v0.7.0...v0.7.1) (2026-08-27)


### Bug Fixes

* **npm:** publish the wrapper with the binary version it actually fetches ([#94](https://github.com/seanpham99/dbtools/issues/94)) ([da462ed](https://github.com/seanpham99/dbtools/commit/da462ede7ab581aef2ef4308908ea0e1a0b823bb))

## [0.7.0](https://github.com/seanpham99/dbtools/compare/v0.6.0...v0.7.0) (2026-08-27)


### ⚠ BREAKING CHANGES

* own the migration runner, drop golang-migrate ([#90](https://github.com/seanpham99/dbtools/issues/90))

### Features

* **dblock:** own the migration lock, with the tests it never had ([#89](https://github.com/seanpham99/dbtools/issues/89)) ([dc237a4](https://github.com/seanpham99/dbtools/commit/dc237a45869589fde576d7f6022684f9f8c7b124))
* own the migration runner, drop golang-migrate ([#90](https://github.com/seanpham99/dbtools/issues/90)) ([149bf68](https://github.com/seanpham99/dbtools/commit/149bf68051fdab47c221f765fa576026519cda7a))
* **squash:** run the dump tool inside the server's own container ([#87](https://github.com/seanpham99/dbtools/issues/87)) ([#88](https://github.com/seanpham99/dbtools/issues/88)) ([3795357](https://github.com/seanpham99/dbtools/commit/3795357e9389612540e928c0222a0f233f3cbb7c))


### Bug Fixes

* cursor collision, diff false positives, squash dump portability, doctor usage ([#82](https://github.com/seanpham99/dbtools/issues/82)) ([99986b7](https://github.com/seanpham99/dbtools/commit/99986b7f2670bddcf7beeb26c35f0df21d95b619))
* **diff:** guarantee scratch/target version parity, delete the normaliser ([#86](https://github.com/seanpham99/dbtools/issues/86)) ([160aad0](https://github.com/seanpham99/dbtools/commit/160aad057a08546583b965435a04976b4dc4147f))

## [0.6.0](https://github.com/seanpham99/dbtools/compare/v0.5.0...v0.6.0) (2026-08-27)


### Features

* add dbtools squash command (closes [#63](https://github.com/seanpham99/dbtools/issues/63)) ([#77](https://github.com/seanpham99/dbtools/issues/77)) ([4bd49c8](https://github.com/seanpham99/dbtools/commit/4bd49c88e9f7ee9122d881edea0272ffa2a04133))
* extend Introspect to a full structural catalog ([#75](https://github.com/seanpham99/dbtools/issues/75)) ([0563d99](https://github.com/seanpham99/dbtools/commit/0563d9903c951be03e126c9fc119b51895fbe3a4))
* implement dbtools diff command (closes [#62](https://github.com/seanpham99/dbtools/issues/62)) ([#76](https://github.com/seanpham99/dbtools/issues/76)) ([436bff3](https://github.com/seanpham99/dbtools/commit/436bff3b5d7f076dacb52ab78d51cadc5bc329d9))
* ledger-free mode for plan, verify, doctor, status ([#62](https://github.com/seanpham99/dbtools/issues/62)) ([#73](https://github.com/seanpham99/dbtools/issues/73)) ([0e70c75](https://github.com/seanpham99/dbtools/commit/0e70c75334a82bd212216f69614b533ba8e70b6d))

## [0.5.0](https://github.com/seanpham99/dbtools/compare/v0.4.0...v0.5.0) (2026-08-26)


### Features

* add log-format flag for structured json logging ([#68](https://github.com/seanpham99/dbtools/issues/68)) ([ef3d832](https://github.com/seanpham99/dbtools/commit/ef3d8320c274a13f547b96d63fdd02c8e179df3c))
* add official multi-arch docker image ([#65](https://github.com/seanpham99/dbtools/issues/65)) ([1e36e55](https://github.com/seanpham99/dbtools/commit/1e36e551eda57a446c2a19d8b5314b43819609e9))
* add postgres error diagnostics and notice forwarding ([#67](https://github.com/seanpham99/dbtools/issues/67)) ([a6f8404](https://github.com/seanpham99/dbtools/commit/a6f840463741b8d761ba1d50129e8df2663cd472))
* implement dbtools adopt command (closes [#61](https://github.com/seanpham99/dbtools/issues/61)) ([#72](https://github.com/seanpham99/dbtools/issues/72)) ([bb62c39](https://github.com/seanpham99/dbtools/commit/bb62c3998a1e18ff7b8a645cc9121c2d78d1d64b))


### Bug Fixes

* address issue [#60](https://github.com/seanpham99/dbtools/issues/60) code-review findings ([#70](https://github.com/seanpham99/dbtools/issues/70)) ([853cfb8](https://github.com/seanpham99/dbtools/commit/853cfb826be28bf42eb4d5249650196af4e01484))

## [0.4.0](https://github.com/seanpham99/dbtools/compare/v0.3.0...v0.4.0) (2026-08-25)


### Features

* **docs:** polish landing page with motion system, native db logos, and centered hero ([#46](https://github.com/seanpham99/dbtools/issues/46)) ([0a88d3a](https://github.com/seanpham99/dbtools/commit/0a88d3a576e5d5d22f1b6fb331390e3ca3621a68))
* **mysql:** add MySQL engine support and `dbtools clone` (prod→dev, masked-by-default) command ([#47](https://github.com/seanpham99/dbtools/pull/47)) ([2ad3e08](https://github.com/seanpham99/dbtools/commit/2ad3e08f7af2d523d47f91eff067e9527c1d121b))
* **container:** project-scoped local Docker container/volume naming, dynamic or pinned host ports, data persistence across `stop`/`start`, new `restart`/`logs` commands, and the missing MySQL container spec ([#50](https://github.com/seanpham99/dbtools/pull/50)) ([308be64](https://github.com/seanpham99/dbtools/commit/308be64c103ed7339f05a40f5b9b5a498d1f3eee))

### Bug Fixes

* **reset:** resolve the maintenance connection from the local target's actual URL instead of a fixed port, and refuse to build one for a non-loopback host ([#50](https://github.com/seanpham99/dbtools/pull/50)) ([589fd92](https://github.com/seanpham99/dbtools/commit/589fd923d1a1a5a17c49abce0f71ba47c336ccc0))

## [0.3.0] - 2026-08-24

v0.3 — health & security doctor audit, classicmodels real-data integration corpus, dirty recovery, and dev-loop enhancements.

### Added

- **Health & Security Audit (`dbtools doctor`)**:
  - `dbtools doctor [target] [--json]` — strictly read-only check across connectivity, ledger integrity (hash comparison), version sync, live object drift summary, dirty ledger detection, and security configuration (target protection and url_env usage).
  - Exit code contract: `0` healthy, `1` error/unreachable, `2` issues detected (drift, dirty, pending migrations, security warnings). Documented in `docs/doctor-checks.md`.
- **Classicmodels Real-Data Integration Suite**:
  - Committed real-data fixture corpus ported across SQLite, PostgreSQL, and MSSQL with canonical schema, foreign keys, and seed data.
  - Consolidated test runner in `internal/testutil` exercising multi-version migration sequences, content hash drift, and golden typegen regression checks.
- **Dirty Migration Recovery (`dbtools force`)**:
  - `dbtools force <version> [--target <target>] [--yes]` — recovers from interrupted or dirty migration states by aligning the tracking version and clearing the dirty bit.
- **Local Dev-Loop DX Enhancements**:
  - `dbtools start` container readiness polling — polls port and ping until database engine accepts connections (`--timeout`, `--no-wait`).
  - Automatic target database creation — creates missing local/unprotected databases on container instances seamlessly during dev loop.
  - `dbtools reset [target]` — allows specifying any unprotected target (defaults to `local`).
  - `dbtools status [target]` — supports positional target filtering and displays `[unconfigured]` for unset environment variables without erroring during general status.

---

## [0.2.0] - 2026-08-21

v0.2 — rollback + agent ergonomics + TypeScript generation.

### Added

- **Down migrations & ledger-only rollback**:
  - `dbtools down <target> [N]` — applies `.down.sql` files in reverse, recorded in the ledger.
  - `dbtools rollback <target>` — ledger-only soft-revert (never data-destroying), the safe prod verb.
  - Production gate: `down` requires `--preview --yes` on protected targets.
- **Agent ergonomics (AI-agent + CI contract)**:
  - Terraform-style exit-code contract: `0` clean, `1` error, `2` drift/pending. Documented in `docs/exit-codes.md`.
  - `--dry-run` for `up`/`push` (prints SQL, applies nothing).
  - Universal `--json` output on all commands.
  - `DBTOOLS_NO_PROMPT=1` / non-TTY fail-closed mode.
  - Dirty-ledger refusal: `up` refuses when the ledger is dirty.
- **TypeScript generation**:
  - `dbtools generate --lang ts [--zod]` — Supabase-style `export interface` per table, optional zod schemas.
  - SQL→TS mapping (int8→bigint, timestamps→string, json→any), reserved-word escaping, `--check` support.
- **npx installer**:
  - `@dbtools/cli` npm wrapper — thin downloader of the GoReleaser binary; version-synced release pipeline.

### Changed

- Engine seams deepened (`internal/migrator.Dir` unified, render dissolved, apply stepping hardened).

---

## [0.1.0] - 2026-08-21

Initial open-source release of `dbtools` — the database migration authority and local dev-loop for modern engineering teams and AI agents.

### Added

- **Multi-Engine Migration Engine**:
  - Native engine support for MSSQL Server, PostgreSQL, and SQLite.
  - PostgreSQL engine with clean session state reset per migration step to ensure migration isolation.
  - MSSQL batch execution supporting `GO` statement splitting and transaction handling.
  - File-based SQLite engine for local dev and lightweight serverless deployments.
- **Migration Ledger & Drift Detection**:
  - `dbtools_migration_history` ledger table tracking migration state (`applied`/`reverted`) and cryptographic SHA-256 content hashes.
  - Read-only `dbtools verify` command checking live database objects (tables, views) against migration definitions and detecting post-apply file mutations.
  - Drop-lifecycle reasoning in `verify` so tables legitimately dropped by subsequent migrations are not falsely flagged as drift.
  - `dbtools repair` command to safely adjust ledger state and synchronize version cursors.
- **Target Safety & Environment Scoping**:
  - Declarative target configurations in `dbtools.toml` with `url_env` mappings to prevent hardcoded credentials.
  - Target protection flags (`protected = true`) ensuring destructive commands (`up`, `reset`) cannot run accidentally against production targets.
  - Explicit confirmation and preview requirements for remote target pushes (`dbtools push`).
- **Python Type Generation**:
  - `dbtools generate` introspects live database schemas and emits type-safe, versioned Pydantic v2 `BaseModel` classes with PascalCased naming.
  - `--check` flag to verify Python model sync against live schemas in CI pipelines.
- **Developer Experience & Observability**:
  - Bubble Tea interactive terminal dashboard (`dbtools dashboard`).
  - Ephemeral MSSQL container dev-loop orchestration (`start`, `stop`, `reset`, and `seed.sql` automation).
  - Standardized Go module path `github.com/seanpham99/dbtools` with one-line installation (`go install`).
