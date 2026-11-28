// @ts-check

/**
 * @typedef {object} MarkdownToken
 * @property {string} type
 * @property {string} text
 * @property {number} startLine
 * @property {number} startColumn
 * @property {MarkdownToken[]} children
 */

export default {
	names: [ "code-block-tab-indentation" ],
	description: "Use tabs for code block indentation",
	tags: [ "code", "whitespace" ],
	parser: "micromark",
	/**
	 * @param {{ parsers: { micromark: { tokens: MarkdownToken[] } } }} params
	 * @param {(error: { lineNumber: number, range: [number, number] }) => void} onError
	 */
	function(params, onError) {
		/** @param {MarkdownToken} token */
		function visit(token) {
			// Micromark gives code content its own token after any Markdown prefixes.
			if (token.type === "codeFlowValue") {
				const indent = /^(\t*)( +)/.exec(token.text);
				if (indent && token.text.trim()) {
					const [ , tabs, spaces ] = indent;
					onError({
						lineNumber: token.startLine,
						range: [ token.startColumn + tabs.length, spaces.length ]
					});
				}
			}
			token.children.forEach(visit);
		}

		params.parsers.micromark.tokens.forEach(visit);
	}
};
