---
"@biomejs/biome": patch
---

Fixed a panic in the Vue parser when a `@` or `#` shorthand directive has no argument (`<Foo @>`) or a modifier has no name (`<Foo @click.>`). Biome now reports a parse error instead of crashing.
