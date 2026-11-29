# format/return-object-newline

Use a multiline object literal when returning an object with properties. The fixer inserts line breaks inside the braces and indents the existing body by one tab. It uses the file’s line endings.

```js
// Before
function getSettings() {
	return { language: "en" };
}

// After
function getSettings() {
	return {
		language: "en"
	};
}
```

The formatting config enables this rule for TypeScript and TSX files. [formatting.js](../../config/formatting.js)
