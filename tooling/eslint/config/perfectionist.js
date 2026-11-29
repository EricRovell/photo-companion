// @ts-check

import perfectionist from "eslint-plugin-perfectionist";

/** @satisfies {import("eslint/config").Config} */
const config = {
	name: "typescript/perfectionist",
	files: [ "**/*.{ts,tsx}" ],
	plugins: { perfectionist },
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
		"perfectionist/sort-union-types": "error"
	}
};

export default config;
