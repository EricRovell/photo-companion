// @ts-check

import stylistic from "@stylistic/eslint-plugin";

import { jsxWrapProps, returnObjectNewline } from "../rules/index.js";

/** @satisfies {import("eslint/config").Config} */
export const formatting = {
	name: "typescript/formatting",
	files: [ "**/*.{ts,tsx}" ],
	plugins: {
		"@stylistic": stylistic,
		format: { rules: { "return-object-newline": returnObjectNewline } }
	},
	rules: {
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
};

/** @satisfies {import("eslint/config").Config} */
export const jsxFormatting = {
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
};
