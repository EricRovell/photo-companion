// @ts-check

import relativeImportsWithinSlices from "../fsd-relative-imports.js";

/** @satisfies {import("eslint/config").Config[]} */
const config = [
	...relativeImportsWithinSlices,
	{
		name: "fsd/shared-imports",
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
	}
];

export default config;
