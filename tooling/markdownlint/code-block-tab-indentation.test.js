// @ts-check

import { spawnSync } from "node:child_process";
import { execPath } from "node:process";
import { fileURLToPath } from "node:url";

import { expect, test } from "vitest";

const cli = fileURLToPath(new URL("markdownlint-cli2-bin.mjs", import.meta.resolve("markdownlint-cli2")));

/** @param {string[]} lines */
function lintMarkdown(lines) {
	return spawnSync(execPath, [ cli, "--no-globs", "-" ], {
		encoding: "utf8",
		input: [ "# Example", "", ...lines, "" ].join("\n")
	});
}

test("rejects spaces and mixed indentation inside a code fence", () => {
	const { status, stderr } = lintMarkdown([
		"```js",
		"  run();",
		"\t run();",
		"```"
	]);

	expect(status).toBe(1);
	expect(stderr).toContain("stdin:4:1 error code-block-tab-indentation");
	expect(stderr).toContain("stdin:5:2 error code-block-tab-indentation");
});

test("accepts tab-indented code in a blockquote inside a list", () => {
	const { status, stderr } = lintMarkdown([
		"- Example",
		"",
		"  > ```js",
		"  > function example() {",
		"  > \treturn 1;",
		"  > }",
		"  > ```"
	]);

	expect(status).toBe(0);
	expect(stderr).toBe("");
});

test("checks indentation after the Markdown prefix of an indented code block", () => {
	const { status, stderr } = lintMarkdown([
		"    function example() {",
		"    \thandleSuccess();",
		"      handleError();",
		"    }"
	]);

	expect(status).toBe(1);
	expect(stderr).toContain("stdin:3 error MD046/code-block-style");
	expect(stderr).toContain("stdin:5:5 error code-block-tab-indentation Use tabs for code block indentation");
});
