// @ts-check

import { Linter } from "eslint";
import { expect, test } from "vitest";

import config from "../vitest.js";

const linter = new Linter();

test.each([
	"packages/photo-companion/src/model/tests/file.test.ts",
	"packages/photo-companion/src/ui/tests/view.test.tsx",
	"packages/photo-companion/src/consts/tests/translation.contract.test.ts",
	"packages/photo-companion/test/render-hook.test.tsx",
	"packages/other/src/model/file.test.ts",
	"packages/other/test/file.test.ts"
])("allows %s", filename => {
	expect(linter.verify("", config, { filename })).toStrictEqual([]);
});

test.each([
	"packages/photo-companion/src/model/file.test.ts",
	"packages/photo-companion/src/ui/view.test.tsx",
	"packages/photo-companion/src/model/tests/nested/file.test.ts",
	"packages/photo-companion/src/model/tests/file.spec.ts",
	"packages/photo-companion/test/render-hook.spec.tsx"
])("rejects %s", filename => {
	const messages = linter.verify("", config, { filename });

	expect(messages.map(message => message.ruleId)).toStrictEqual([ "vitest/consistent-test-filename" ]);
});
