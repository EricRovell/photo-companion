// @ts-check

import { resolve } from "node:path";
import storybook from "eslint-plugin-storybook";

// Storybook's preset declarations use older ESLint rule context types.
const recommended = /** @type {import("eslint/config").Config[]} */ (
	storybook.configs["flat/recommended"]
);

/** @satisfies {import("eslint/config").Config[]} */
const config = [
	...recommended,
	{
		name: "storybook/stories",
		files: [ "packages/photo-companion/src/**/*.stories.{ts,tsx}" ],
		rules: {
			"storybook/csf-component": "error",
			"storybook/meta-inline-properties": "error",
			"storybook/meta-satisfies-type": "error",
			"storybook/no-stories-of": "error"
		}
	},
	{
		name: "storybook/main-config",
		// The preset matches .storybook/main relative to the workspace root.
		files: [
			"packages/photo-companion/.storybook/main.{js,cjs,mjs,ts}"
		],
		rules: {
			"storybook/no-uninstalled-addons": [ "error", {
				packageJsonLocation: resolve(import.meta.dirname, "../../../packages/photo-companion/package.json")
			}]
		}
	}
];

export default config;
