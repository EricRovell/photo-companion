// @ts-check

import vitest from "@vitest/eslint-plugin";

/** @satisfies {import("eslint/config").Config} */
const config = {
	files: [ "**/*.{test,spec}.{js,jsx,ts,tsx}" ],
	...vitest.configs.recommended,
	name: "vitest/tests",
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
};

export default config;
