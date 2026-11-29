# ESLint rules

Each directory contains `<rule-name>.js`, `<rule-name>.test.js`, and a README. Its `index.js` re-exports the implementation, and the root `index.js` collects those exports for the ESLint config.

| Rule | Purpose |
| --- | --- |
| [jsx/wrap-props](./jsx-wrap-props/README.md) | Wrap JSX children and props to fit the configured width. |
| [fsd/relative-imports-within-slice](./relative-imports-within-slice/README.md) | Require relative imports and re-exports within a Feature-Sliced Design slice. |
| [format/return-object-newline](./return-object-newline/README.md) | Expand single-line object literals with properties in return statements. |

Run all rule tests from the repository root with `pnpm test:unit tooling/eslint/rules`.
