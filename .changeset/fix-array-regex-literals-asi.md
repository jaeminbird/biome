---
"@biomejs/biome": patch
---

The safe fixes of [`useArrayLiterals`](https://biomejs.dev/linter/rules/use-array-literals/) and [`useRegexLiterals`](https://biomejs.dev/linter/rules/use-regex-literals/) no longer join a statement with the previous one when that statement doesn't end with a semicolon. The fixes now add a `;` first.

```diff
  const values = load()
- new Array(1, 2).forEach(log)
+ ;[1, 2].forEach(log)
```
