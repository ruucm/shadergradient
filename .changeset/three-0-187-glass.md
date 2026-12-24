---
'@shadergradient/react': patch
'@shadergradient/vue': patch
---

Fix gradients not being drawn with three.js 0.187 and newer, which no longer has
the `cube_uv_reflection_fragment` shader chunk.

Fix the `glass` shader not compiling with environment lighting (`lightType: 'env'`),
on any three.js version.
