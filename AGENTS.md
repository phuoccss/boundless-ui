# boundless-ui

The source of Visual Sonata's themeless components: React Aria wrappers (`packages/ui/react-aria-components/`) and common components (`packages/ui/common/`); paths are relative to this folder. Their CSS describes structure only and reads every visual value from `--vs-*` custom properties. The `vsui` CLI copies them into a project as source, so the code here is the code users read and change.

## Code style

Code here runs as source in users' projects, with their tooling and without our packages:

- Plain React: `useState` and `useEffect` where they fit.
- Array methods for `filter`, `map` and `flatMap` chains.
- The global `fetch`.
- Relative imports.

## Workspace and publishing

The workflows are in `.github`. `@phuoccss/tooling` comes from npm through the catalog's `0.x`.

`boundless-ui` publishes from this repository (`tasks/publish.ts`), through npm's trusted publishing.
