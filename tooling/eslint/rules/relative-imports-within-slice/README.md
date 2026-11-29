# fsd/relative-imports-within-slice

Use relative paths for imports and re-exports within the current Feature-Sliced Design slice. The rule also checks dynamic `import()` calls with string literals.

From a file in `features/settings/model`, the rule fixes a path into the same slice.

```ts
// Before
import { value } from "~/features/settings/consts/model";

// After
import { value } from "../consts/model";
```

An import of the slice’s public entry point, such as `~/features/settings`, is reported for manual replacement with a direct import.

The FSD config sets `alias` to the slice’s public alias and `sliceRoot` to its absolute directory path. [fsd.js](../../config/fsd.js)
