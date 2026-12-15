// @ts-check

import vitest from "@vitest/eslint-plugin";

// These packages use a separate test directory for each module under src/.
const MODULE_TEST_DIRECTORIES = {
	"photo-companion": "tests"
};

/** @satisfies {import("eslint/config").Config} */
const tests = {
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

/** @satisfies {import("eslint/config").Config} */
const libraryTests = {
	name: "vitest/library-tests",
	files: [ "packages/*/**/*.{test,spec}.{js,jsx,ts,tsx}" ],
	ignores: Object.keys(MODULE_TEST_DIRECTORIES).map(name => `packages/${name}/**`),
	rules: {
		"vitest/consistent-test-filename": [ "error", {
			pattern: /(?:^|[/\\])packages[/\\][^/\\]+[/\\]src[/\\]tests[/\\][^/\\]+\.test\.[jt]sx?$/.source
		}]
	}
};

/** @type {import("eslint/config").Config[]} */
const directoryRules = Object.entries(MODULE_TEST_DIRECTORIES).map(([ packageName, directory ]) => {
	const escapedDirectory = directory.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

	return {
		name: `vitest/test-directory/${packageName}`,
		files: [ `packages/${packageName}/src/**/*.{test,spec}.{ts,tsx}` ],
		rules: {
			"vitest/consistent-test-filename": [ "error", {
				pattern: String.raw`[/\\]${escapedDirectory}[/\\][^/\\]+\.test\.tsx?$`
			}]
		}
	};
});

export default [ tests, libraryTests, ...directoryRules ];
