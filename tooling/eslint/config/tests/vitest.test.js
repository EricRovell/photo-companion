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
	"packages/utils/src/tests/math.test.ts",
	"packages/other/src/tests/file.test.tsx",
	"tooling/eslint/config/tests/vitest.test.js"
])("allows %s", filename => {
	expect(linter.verify("", config, { filename })).toStrictEqual([]);
});

test.each([
	"packages/photo-companion/src/model/file.test.ts",
	"packages/photo-companion/src/ui/view.test.tsx",
	"packages/photo-companion/src/model/tests/nested/file.test.ts",
	"packages/photo-companion/src/model/tests/file.spec.ts",
	"packages/photo-companion/test/render-hook.spec.tsx",
	"packages/utils/test/math.test.ts",
	"packages/utils/src/math.test.ts",
	"packages/other/src/model/tests/file.test.ts",
	"packages/other/src/tests/nested/file.test.ts",
	"packages/other/src/tests/file.spec.ts"
])("rejects %s", filename => {
	const messages = linter.verify("", config, { filename });

	expect(messages.map(message => message.ruleId)).toStrictEqual([ "vitest/consistent-test-filename" ]);
});
