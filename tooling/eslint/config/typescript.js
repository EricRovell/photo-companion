// @ts-check

import { resolve } from "node:path";
import tseslint from "typescript-eslint";

/** @satisfies {import("eslint/config").Config[]} */
export const typescriptProjects = [
	{
		name: "typescript/workspace",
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
				tsconfigRootDir: resolve(import.meta.dirname, "../../.."),
				ecmaVersion: "latest"
			}
		}
	},
	{
		name: "typescript/package-sources",
		files: [ "packages/*/src/**/*.{ts,tsx}", "packages/*/.storybook/**/*.{ts,tsx}" ],
		languageOptions: { parserOptions: { project: true } }
	},
	{
		name: "typescript/tests",
		files: [
			"packages/photo-companion/test/**/*.{ts,tsx}",
			"packages/*/src/tests/**/*.{ts,tsx}",
			"packages/*/src/**/*.{test,spec}.{ts,tsx}"
		],
		languageOptions: { parserOptions: { project: [ "./packages/*/tsconfig.test.json" ] } }
	},
	{
		name: "typescript/app-tooling",
		files: [
			"packages/photo-companion/vite.config.ts",
			"packages/photo-companion/vitest.config.ts",
			"packages/photo-companion/plugins/*.ts"
		],
		languageOptions: { parserOptions: { project: "./packages/photo-companion/tsconfig.node.json" } }
	}
];

/** @satisfies {import("eslint/config").Config} */
export const typescriptRules = {
	name: "typescript/rules",
	files: [ "**/*.{ts,tsx}" ],
	plugins: { "@typescript-eslint": tseslint.plugin },
	rules: {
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
		"@typescript-eslint/prefer-for-of": "off"
	}
};
