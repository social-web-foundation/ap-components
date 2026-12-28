# Changelog

<!-- markdownlint-configure-file { "MD024": { "siblings_only": true } } -->

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Historical entries were reconstructed from Git history; dates are taken from
the tagged release commits.

## [Unreleased]

### Added

- Add `npm run lint` to run ESLint with neostandard on JavaScript and
  markdownlint-cli2 on Markdown. Run both checks before tests in the release
  workflow.

## [2.0.0] - 2026-12-26

### Added

- An `as2` JavaScript property on `ActivityPubElement` components for
  supplying activitystrea.ms models directly.
- Elements for 25 additional activity types, with summary lines, embedded
  objects, publication times, and automatic activity dispatch.
- Actor elements for Application, Group, Organization, Person, and Service,
  and object elements for Audio, Document, Event, Hashtag, Image, Mention,
  Page, Place, Profile, Question, Relationship, Tombstone, and Video, with
  automatic object dispatch and type-specific rendering.
- Exported `ActivityPubActivityBase` and `ActivityPubObjectBase` classes,
  plus static `ActivityPubElement` helpers for model types, text, icons,
  links, and object-valued properties.
- Theme customization through `--ap-*` CSS design tokens and named
  `::part()` selectors, with documentation for tokens and styling hooks.
- An opt-in `themes/default.css` stylesheet, included in the published
  package, with light and dark colour schemes.
- Browser tests for model inputs, language maps, expanded and multiple types,
  new element types, automatic dispatch, and standalone imports.

### Changed

- **Breaking:** Import inline `json` values (plain objects or JSON strings)
  and fetched documents asynchronously through activitystrea.ms with JSON-LD
  expansion. Model-backed getters now require import to complete; await
  `ActivityPubElement.updateComplete` for pending fetches and model loading.
- **Breaking:** Read text through model language maps and normalize published
  timestamps to ISO strings, which may differ from the original JSON values.
- **Breaking:** Pass models directly to collection children and embedded
  components instead of serializing them to JSON. Custom child renderers
  receive `as2` instead of `json`.
- **Breaking:** Build `ActivityPubObject.typeMap` and
  `ActivityPubActivityItem.typeMap` lazily to avoid circular imports. Each
  access returns a fresh object; extending the map by mutation or assignment
  is no longer supported.
- Restyle component cards, layouts, feed selectors, and loading placeholders
  using theme tokens, with host-page fonts and colours inherited when no
  theme is applied.
- Update locked development dependencies: @rollup/plugin-commonjs,
  @rollup/plugin-json, @rollup/plugin-node-resolve, @rollup/pluginutils,
  and @web/test-runner-mocha.

### Removed

- **Breaking:** Remove the `getId()`, `getWebPage()`, and `getIcon()` instance
  helpers from `ActivityPubElement` in favour of model IDs and static model
  helpers, including `webPageOf()` and `iconOf()`. Subclasses that call or
  override the removed methods must migrate; inherited getters and note
  avatar rendering now use static model helpers.

### Fixed

- Prefer Activity Streams types when an object has multiple types.
- Preserve bare-URL icons, handle Image icons using `href` instead of `url`,
  and quote avatar background-image URLs.
- Keep actor names and summaries in the content column and use a
  single-column layout when no icon is available.
- Allow inherited `--ap-min-width` and `--ap-min-height` values to override
  the default component dimensions.
- Prevent in-flight fetches and imports from overwriting a directly
  assigned `as2` model.
- Render embedded first collection pages without unnecessarily fetching
  them again.
- Select HTML links from multi-value `url` properties using each link's
  `mediaType`.
- Avoid duplicate card borders on object and activity dispatch wrappers
  while retaining borders on activity cards and embedded objects.
- Avoid circular-import initialization errors when importing type-specific
  elements directly.
- Use `href` as the destination for Mention and Hashtag links.

## [1.4.6] - 2026-12-14

### Changed

- Update activitypub-webfinger and webfinger.
- Update locked runtime dependencies: activitystrea.ms, bcp-47-match, and DOMPurify.
- Update locked development dependencies: @web/test-runner-mocha and cross-spawn.

## [1.4.5] - 2026-11-24

### Changed

- Update activitypub-webfinger, activitystrea.ms, and webfinger.
- Update locked dependencies: DOMPurify and undici.
- Update development dependencies, including @web/dev-server-rollup,
  @web/test-runner, @web/test-runner-mocha, qs, and serialize-javascript.

## [1.4.4] - 2026-10-16

### Fixed

- Use native fetch for actor page WebFinger discovery so custom ActivityPub
  fetch functions do not route WebFinger requests through an ActivityPub proxy.

## [1.4.3] - 2026-10-16

### Added

- Test fixtures and coverage for Unicode usernames and internationalized domains
  in actor discovery and handle display.

### Changed

- Use activitypub-webfinger for actor discovery and readable handle derivation,
  and webfinger for account URI formatting.
- Bundle dependencies for browser tests.
- Upgrade activitystrea.ms, Chai, and @rollup/plugin-node-resolve.

### Fixed

- Display decoded usernames and Unicode domains in actor handles while using
  percent-encoded usernames and IDNA domains in `web+acct:` links.
- Render the actor profile's WebFinger link as a Lit template.
- Use bounded timer polling in actor page tests to avoid background-tab
  animation frame timeouts.

## [1.4.2] - 2026-10-05

### Changed

- Updated qs, rollup, side-channel, and side-channel-list.

## [1.4.1] - 2026-10-05

### Fixed

- Install dependencies in the publishing job so the prepack bundle build can
  run. The 1.4.0 npm publication failed before uploading the package.

## [1.4.0] - 2026-10-05

### Added

- Self-contained, minified ES module bundle with source maps, built before
  packaging and used by default on UNPKG and jsDelivr.
- Documentation for bundler usage and local development.

### Changed

- Replaced CDN imports with npm dependencies for lit, dompurify,
  activitystrea.ms, and infinite-scroll-component. Direct source imports in
  browsers now require a bundler or import map; CDN users can use the bundle.
- Updated activitystrea.ms, dompurify, undici, ws, nanoid, ip-address,
  brace-expansion, and js-yaml.
- Updated chai, mocha, @web/test-runner, and @web/test-runner-mocha.
- Limited published files to the entry point, components, and bundle.
- Updated actions/checkout and actions/setup-node.
- Updated release tests to Node.js 22, 24, and 26, and publishing to Node.js 26.
- Enabled Dependabot updates and a seven-day cooldown
  for npm and GitHub Actions updates.

## [1.3.0] - 2026-04-27

### Added

- Collection titles and item counts.

## [1.2.6] - 2026-03-24

### Changed

- Separated release testing from publishing, added a Node.js test matrix,
  and enabled npm provenance.

## [1.2.5] - 2026-03-24

### Changed

- Configured npm trusted publishing.
- Updated actions/checkout and actions/setup-node.

## [1.2.4] - 2026-03-24

### Fixed

- Handled object and array values for actor page URLs.

## [1.2.3] - 2025-08-16

### Fixed

- Handled object and array values for actor item URLs.

## [1.2.2] - 2025-08-16

### Fixed

- Handled embedded objects in collection pagination links (`first` and `next`).

## [1.2.1] - 2025-08-15

### Fixed

- Corrected an import referencing the old activity module name.

## [1.2.0] - 2025-08-13

### Added

- Loading skeletons and CSS variables for minimum component dimensions.
- `ap-activity-item`, retaining the `ap-activity` element and
  `ActivityPubActivity` class for compatibility.

### Fixed

- Corrected the collection item element property name.

## [1.1.0] - 2025-06-07

### Added

- Browser tests using Web Test Runner.
- Automated npm publishing on version tags.

### Changed

- Moved object-type dispatch into `ap-object` for reuse by activity components.

## [1.0.5] - 2025-06-03

### Fixed

- Handled collections containing a single item.

## [1.0.4] - 2025-05-30

### Changed

- Documented the required module script type for browser loading.

## [1.0.3] - 2025-05-30

### Fixed

- Corrected imports in the package entry point.

## [1.0.2] - 2025-05-28

### Removed

- Unused configuration file.

## [1.0.1] - 2025-05-28

### Fixed

- Added the missing package entry point.

## [1.0.0] - 2025-05-28

### Added

- Initial public release of the ActivityPub Web Components package.
- Components for actors, profiles, avatars, notes, articles, activities,
  and collections with infinite scrolling.
- Loading from JSON or remote object URLs, with a configurable fetch function.
- HTML sanitization with DOMPurify.
- Apache License, Version 2.0.

[Unreleased]: https://github.com/social-web-foundation/ap-components/compare/v2.0.0...HEAD
[2.0.0]: https://github.com/social-web-foundation/ap-components/compare/v1.4.6...v2.0.0
[1.4.6]: https://github.com/social-web-foundation/ap-components/compare/v1.4.5...v1.4.6
[1.4.5]: https://github.com/social-web-foundation/ap-components/compare/v1.4.4...v1.4.5
[1.4.4]: https://github.com/social-web-foundation/ap-components/compare/v1.4.3...v1.4.4
[1.4.3]: https://github.com/social-web-foundation/ap-components/compare/v1.4.2...v1.4.3
[1.4.2]: https://github.com/social-web-foundation/ap-components/compare/v1.4.1...v1.4.2
[1.4.1]: https://github.com/social-web-foundation/ap-components/compare/v1.4.0...v1.4.1
[1.4.0]: https://github.com/social-web-foundation/ap-components/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/social-web-foundation/ap-components/compare/v1.2.6...v1.3.0
[1.2.6]: https://github.com/social-web-foundation/ap-components/compare/v1.2.5...v1.2.6
[1.2.5]: https://github.com/social-web-foundation/ap-components/compare/v1.2.4...v1.2.5
[1.2.4]: https://github.com/social-web-foundation/ap-components/compare/v1.2.3...v1.2.4
[1.2.3]: https://github.com/social-web-foundation/ap-components/compare/v1.2.2...v1.2.3
[1.2.2]: https://github.com/social-web-foundation/ap-components/compare/v1.2.1...v1.2.2
[1.2.1]: https://github.com/social-web-foundation/ap-components/compare/v1.2.0...v1.2.1
[1.2.0]: https://github.com/social-web-foundation/ap-components/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/social-web-foundation/ap-components/compare/v1.0.5...v1.1.0
[1.0.5]: https://github.com/social-web-foundation/ap-components/compare/v1.0.4...v1.0.5
[1.0.4]: https://github.com/social-web-foundation/ap-components/compare/v1.0.3...v1.0.4
[1.0.3]: https://github.com/social-web-foundation/ap-components/compare/v1.0.2...v1.0.3
[1.0.2]: https://github.com/social-web-foundation/ap-components/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/social-web-foundation/ap-components/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/social-web-foundation/ap-components/releases/tag/v1.0.0
