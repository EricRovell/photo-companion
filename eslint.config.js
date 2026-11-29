// @ts-check

import { resolve } from "node:path";

import eslint from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import vitest from "@vitest/eslint-plugin";
import tseslint from "typescript-eslint";
import solid from "eslint-plugin-solid";
import perfectionist from "eslint-plugin-perfectionist";
import storybook from "eslint-plugin-storybook";

import relativeImportsWithinSlices from "./tooling/eslint/fsd-relative-imports.js";
import jsxWrapProps from "./tooling/eslint/rules/jsx-wrap-props.js";
import returnObjectNewline from "./tooling/eslint/rules/return-object-newline.js";

export default tseslint.config(
	{
		linterOptions: {
			reportUnusedDisableDirectives: "error",
			reportUnusedInlineConfigs: "error"
		},
		rules: {
			...eslint.configs.recommended.rules,
			"array-callback-return": "error",
			"default-case-last": "error",
			"eqeqeq": "error",
			"no-duplicate-imports": [ "error", { allowSeparateTypeImports: true } ],
			"no-eval": "error",
			"no-loop-func": "error",
			"no-new-func": "error",
			"no-promise-executor-return": "error",
			"no-return-assign": [ "error", "always" ],
			"no-template-curly-in-string": "error",
			"no-unmodified-loop-condition": "error",
			"no-unreachable-loop": "error",
			"no-unsafe-optional-chaining": [ "error", { disallowArithmeticOperators: true } ]
		}
	},
	...tseslint.configs.strictTypeChecked,
	...tseslint.configs.stylisticTypeChecked,
	storybook.configs["flat/recommended"],
	{
		files: [ "packages/photo-companion/src/**/*.stories.{ts,tsx}" ],
		rules: {
			"storybook/csf-component": "error",
			"storybook/meta-inline-properties": "error",
			"storybook/meta-satisfies-type": "error",
			"storybook/no-stories-of": "error"
		}
	},
	{
		// The preset matches .storybook/main relative to the workspace root.
		files: [
			"packages/photo-companion/.storybook/main.{js,cjs,mjs,ts}"
		],
		rules: {
			"storybook/no-uninstalled-addons": [ "error", {
				packageJsonLocation: resolve(import.meta.dirname, "packages/photo-companion/package.json")
			}]
		}
	},
	{
		ignores: [
			"**/coverage/**",
			"**/.vercel/**",
			"**/dist/*",
			"**/node_modules/*",
			"**/bundle-dts.js",
			"!**/.storybook",
			"eslint.config.js"
		]
	},
	{
		languageOptions: {
			globals: {
				"__dirname": true,
				"DateLike": true,
				"Nullable": true,
				"Nullish": true,
				"VoidFn": true,
				"Undefinable": true
			},
			parserOptions: {
				ecmaFeatures: {
					jsx: true
				},
				project: [
					"./tsconfig.eslint.json",
					"./tsconfig.node.json",
					"./tsconfig.base.json"
				],
				tsconfigRootDir: import.meta.dirname,
				ecmaVersion: "latest"
			}
		}
	},
	{
		files: [ "packages/*/src/**/*.{ts,tsx}", "packages/*/.storybook/**/*.{ts,tsx}" ],
		languageOptions: { parserOptions: { project: true } }
	},
	{
		files: [
			"packages/*/test/**/*.{ts,tsx}",
			"packages/*/src/**/*.{test,spec}.{ts,tsx}"
		],
		languageOptions: { parserOptions: { project: [ "./packages/*/tsconfig.test.json" ] } }
	},
	{
		files: [
			"packages/photo-companion/vite.config.ts",
			"packages/photo-companion/vitest.config.ts",
			"packages/photo-companion/plugins/*.ts"
		],
		languageOptions: { parserOptions: { project: "./packages/photo-companion/tsconfig.node.json" } }
	},
	{
		files: [ "**/*.{ts,tsx}" ],
		plugins: {
			"solid": solid.configs["flat/typescript"].plugins.solid
		},
		rules: { ...solid.configs["flat/typescript"].rules, ...solid.configs["v2-strict"].rules },
		settings: solid.configs["v2-strict"].settings,
		languageOptions: {
			parser: tseslint.parser
		}
	},
	{
		files: [ "**/*.{ts,tsx}" ],
		plugins: {
			"@stylistic": stylistic,
			"@typescript-eslint": tseslint.plugin,
			format: { rules: { "return-object-newline": returnObjectNewline } },
			perfectionist: perfectionist
		},
		rules: {
			"perfectionist/sort-array-includes": "error",
			"perfectionist/sort-classes": "error",
			"perfectionist/sort-enums": "error",
			"perfectionist/sort-exports": "error",
			"perfectionist/sort-imports": [
				"error", {
					ignoreCase: true,
					type: "alphabetical",
					order: "asc",
					groups: [
						[ "builtin", "external" ],
						[ "type-builtin", "type-external" ],
						[ "internal" ],
						[ "parent", "sibling" ],
						[ "side-effect" ],
						[ "type-internal", "type-parent", "type-sibling", "type-index" ],
						[ "side-effect-style" ],
						[ "style" ],
						"unknown"
					],
					newlinesBetween: 1,
					internalPattern: [
						"^~/.*"
					]
				}
			],
			"perfectionist/sort-interfaces": "error",
			"perfectionist/sort-jsx-props": [
				"error",
				{
					type: "unsorted",
					useConfigurationIf: {
						tagMatchesPattern: "^(?:Meta|Show)$"
					}
				},
				{ type: "alphabetical" }
			],
			"perfectionist/sort-maps": "error",
			"perfectionist/sort-named-imports": "error",
			"perfectionist/sort-named-exports": "error",
			"perfectionist/sort-object-types": "error",
			"perfectionist/sort-objects": "error",
			"perfectionist/sort-intersection-types": "error",
			"perfectionist/sort-union-types": "error",
			"no-self-assign": "off",
			"no-console": [ "error", { "allow": [ "warn", "error" ] }],
			"no-unused-private-class-members": "off",
			"@typescript-eslint/consistent-type-exports": "error",
			"@typescript-eslint/consistent-type-imports": "error",
			"@typescript-eslint/no-import-type-side-effects": "error",
			"@typescript-eslint/require-array-sort-compare": "error",
			"@typescript-eslint/switch-exhaustiveness-check": "error",
			"@typescript-eslint/no-unused-private-class-members": "error",
			"@typescript-eslint/no-unused-vars": [
				"error", { "argsIgnorePattern": "_" }
			],
			"@typescript-eslint/strict-boolean-expressions": [ "error", { allowNullableBoolean: true } ],
			"@typescript-eslint/explicit-module-boundary-types": "off",
			"@typescript-eslint/no-confusing-void-expression": [ "error", {
				ignoreArrowShorthand: true
			}],
			"@typescript-eslint/restrict-template-expressions": [ "error", {
				allowAny: false,
				allowBoolean: true,
				allowNever: false,
				allowNullish: false,
				allowNumber: true,
				allowRegExp: false
			}],
			"@typescript-eslint/restrict-plus-operands": [ "error", {
				allowAny: false,
				allowBoolean: false,
				allowNullish: false,
				allowNumberAndString: true,
				allowRegExp: false
			}],
			"@typescript-eslint/prefer-for-of": "off",
			"@stylistic/arrow-spacing": "error",
			"@stylistic/brace-style": [ "error", "1tbs", { allowSingleLine: true } ],
			"@stylistic/comma-dangle": [ "error", {
				arrays: "never",
				objects: "never",
				imports: "never",
				exports: "never"
			}],
			"@stylistic/eol-last": [ "error", "always" ],
			"@stylistic/indent": [ "error", "tab", { SwitchCase: 1, tabLength: 2 } ],
			"@stylistic/key-spacing": "error",
			"@stylistic/keyword-spacing": "error",
			"@stylistic/list-style": [ "error", {
				overrides: {
					"()": "off",
					"<>": "off",
					"[]": "off",
					"{}": "off",
					ExportNamedDeclaration: {
						singleLine: { spacing: "always" }
					},
					ImportDeclaration: {
						singleLine: { spacing: "always" }
					},
					ObjectExpression: {
						singleLine: {
							maxItems: 1,
							spacing: "always"
						}
					},
					ObjectPattern: {
						singleLine: { spacing: "always" }
					}
				}
			}],
			"@stylistic/member-delimiter-style": "error",
			"@stylistic/no-extra-semi": "error",
			"@stylistic/no-mixed-spaces-and-tabs": "error",
			"@stylistic/no-multi-spaces": "error",
			"@stylistic/no-multiple-empty-lines": [ "error", {
				max: 1,
				maxBOF: 0,
				maxEOF: 0
			}],
			"@stylistic/no-trailing-spaces": "error",
			"@stylistic/padding-line-between-statements": [
				"error",
				{
					blankLine: "always",
					prev: "*",
					next: [ "if", "for", "while", "do", "switch", "try", "return", "throw" ]
				},
				{
					blankLine: "always",
					prev: [ "if", "for", "while", "do", "switch", "try" ],
					next: "*"
				}
			],
			"@stylistic/quotes": [ "error", "double" ],
			"@stylistic/semi": [ "error", "always" ],
			"@stylistic/semi-spacing": "error",
			"@stylistic/space-before-blocks": [ "error", {
				classes: "always",
				functions: "off",
				keywords: "off",
				modules: "off"
			}],
			"@stylistic/space-infix-ops": "error",
			"@stylistic/switch-colon-spacing": "error",
			"@stylistic/type-annotation-spacing": "error",
			"@stylistic/type-generic-spacing": "error",
			"format/return-object-newline": "error",
			"linebreak-style": 0,
			"no-var": "error",
			"curly": "error"
		}
	},
	...relativeImportsWithinSlices,
	{
		files: [ "packages/photo-companion/src/shared/**/*.{ts,tsx}" ],
		ignores: [ "**/*.{test,spec,stories}.{ts,tsx}" ],
		rules: {
			"@typescript-eslint/no-restricted-imports": [ "error", {
				patterns: [{
					regex: "^~/(app|entities|features|pages|stories|widgets)(/|$)",
					message: "Shared modules may only depend on other shared modules within the app."
				}]
			}]
		}
	},
	{
		files: [ "**/*.{test,spec}.{js,jsx,ts,tsx}" ],
		...vitest.configs.recommended,
		rules: {
			...vitest.configs.recommended.rules,
			"vitest/consistent-each-for": "error",
			"vitest/consistent-test-filename": "error",
			"vitest/consistent-test-it": "error",
			"vitest/consistent-vitest-vi": "error",
			"vitest/hoisted-apis-on-top": "error",
			"vitest/no-alias-methods": "error",
			"vitest/no-conditional-tests": "error",
			"vitest/no-done-callback": "error",
			"vitest/no-duplicate-hooks": "error",
			"vitest/no-test-return-statement": "error",
			"vitest/padding-around-after-each-blocks": "error",
			"vitest/padding-around-before-each-blocks": "error",
			"vitest/padding-around-describe-blocks": "error",
			"vitest/padding-around-test-blocks": "error",
			"vitest/prefer-called-once": "error",
			"vitest/prefer-comparison-matcher": "error",
			"vitest/prefer-equality-matcher": "error",
			"vitest/prefer-expect-resolves": "error",
			"vitest/prefer-hooks-on-top": "error",
			"vitest/prefer-import-in-mock": "error",
			"vitest/prefer-mock-promise-shorthand": "error",
			"vitest/prefer-mock-return-shorthand": "error",
			"vitest/prefer-spy-on": "error",
			"vitest/prefer-strict-boolean-matchers": "error",
			"vitest/prefer-strict-equal": "error",
			"vitest/prefer-to-have-length": "error",
			"vitest/prefer-vi-mocked": "error",
			"vitest/require-awaited-expect-poll": "error",
			"vitest/require-to-throw-message": "error"
		}
	},
	{
		files: [ "**/*.tsx" ],
		name: "jsx/formatting",
		plugins: {
			jsx: {
				rules: {
					"wrap-props": jsxWrapProps
				}
			}
		},
		rules: {
			"@stylistic/jsx-closing-bracket-location": [ "error", "line-aligned" ],
			"@stylistic/jsx-curly-spacing": "error",
			"@stylistic/jsx-equals-spacing": "error",
			"@stylistic/jsx-quotes": [ "error", "prefer-double" ],
			"@stylistic/jsx-shorthand-boolean": "error",
			"@stylistic/jsx-shorthand-fragment": "error",
			"@stylistic/jsx-tag-spacing": [ "error", {
				afterOpening: "never",
				beforeClosing: "never",
				beforeSelfClosing: "always",
				closingSlash: "never"
			}],
			"jsx/wrap-props": [ "error", { maxWidth: 65, tabWidth: 2 } ]
		}
	}
);
