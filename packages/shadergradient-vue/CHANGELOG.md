# @shadergradient/vue

## 0.1.1

### Patch Changes

- c3efa5c: Fix gradients not being drawn with three.js 0.187 and newer, which no longer has
  the `cube_uv_reflection_fragment` shader chunk.

  Fix the `glass` shader not compiling with environment lighting (`lightType: 'env'`),
  on any three.js version.

- e64e1ed: keep the same colors with three.js 0.188 (3d light was washed out), reflect the environment in glass
- e64e1ed: fix transparent colors being too dark

## 0.1.0

### Minor Changes

- 894f9a1: Add a Vue 3 ShaderGradient renderer using TresJS, with reactive gradient props,
  shared presets and shaders, client-mounted canvases for Nuxt SSR, reduced-motion
  support, camera controls, HDR environments, and grain post-processing.

  Include Vue and Nuxt development examples, standalone package consumers, and
  Playwright coverage. Requires TresJS 5 and Three.js 0.180 or newer.
