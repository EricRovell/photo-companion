// @ts-check

import solid from "eslint-plugin-solid";
import tseslint from "typescript-eslint";

/** @satisfies {import("eslint/config").Config} */
const config = {
	name: "solid/typescript",
	files: [ "**/*.{ts,tsx}" ],
	plugins: {
		"solid": solid.configs["flat/typescript"].plugins.solid
	},
	rules: { ...solid.configs["flat/typescript"].rules, ...solid.configs["v2-strict"].rules },
	settings: solid.configs["v2-strict"].settings,
	languageOptions: {
		parser: tseslint.parser
	}
};

export default config;
