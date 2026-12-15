// @ts-check

import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

import * as config from "./tooling/eslint/config/index.js";

export default defineConfig(
	config.base,
	...tseslint.configs.strictTypeChecked,
	...tseslint.configs.stylisticTypeChecked,
	...config.storybook,
	config.ignores,
	...config.typescriptProjects,
	config.solid,
	config.perfectionist,
	config.typescriptRules,
	config.formatting,
	...config.fsd,
	...config.vitest,
	config.jsxFormatting
);
