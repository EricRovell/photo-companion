// @ts-check

import eslint from "@eslint/js";

/** @satisfies {import("eslint/config").Config} */
export const base = {
	name: "eslint/base",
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
};

/** @satisfies {import("eslint/config").Config} */
export const ignores = {
	name: "eslint/ignores",
	ignores: [
		"**/coverage/**",
		"**/.vercel/**",
		"**/dist/*",
		"**/node_modules/*",
		"**/bundle-dts.js",
		"!**/.storybook",
		"eslint.config.js"
	]
};
