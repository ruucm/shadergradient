# shadergradient

## 2.4.25

### Patch Changes

- e64e1ed: fix positionMix sphere not being drawn, fix glass colors
- c3efa5c: Fix gradients not being drawn with three.js 0.187 and newer, which no longer has
  the `cube_uv_reflection_fragment` shader chunk.

  Fix the `glass` shader not compiling with environment lighting (`lightType: 'env'`),
  on any three.js version.

- e64e1ed: keep the same colors with three.js 0.188 (3d light was washed out), reflect the environment in glass

## 2.4.24

### Patch Changes

- fix gl_Position

## 2.4.23

### Patch Changes

- fix production-wrap react-conciler

## 2.4.22

### Patch Changes

- noExternal 'react-reconciler'

## 2.4.21

### Patch Changes

- mergeCanvasProps

## 2.4.20

### Patch Changes

- fix preset title

## 2.4.19

### Patch Changes

- update control title

## 2.4.18

### Patch Changes

- update FramerControl

## 2.4.17

### Patch Changes

- preserveDrawingBuffer, powerPreference prop

## 2.4.16

### Patch Changes

- refactor: FramerControls

## 2.4.15

### Patch Changes

- restore grain on isMobileSafari

## 2.4.14

### Patch Changes

- isMobileSafari & useMemoryStats

## 2.4.13

### Patch Changes

- refactor

## 2.4.12

### Patch Changes

- remove the old packages/shadergradient dir

## 2.4.11

### Patch Changes

- range: 'disabled' for all presets

## 2.4.10

### Patch Changes

- hide Framer Shader control

## 2.4.9

### Patch Changes

- update Framer controls

## 2.4.8

### Patch Changes

- fix delay in view update

## 2.4.5

### Patch Changes

- enableCameraUpdate for ShaderGradientStateless component

## 2.4.4

### Patch Changes

- lazyLoad with rootMargin

## 2.4.3

### Patch Changes

- restore ssr fixes

## 2.4.0

### Minor Changes

- hide debug logs

## 2.3.6

### Patch Changes

- onCameraUpdate

## 2.3.5

### Patch Changes

- restore Axis

## 2.3.4

### Patch Changes

- glass shader

## 2.3.3

### Patch Changes

- cosmic shader

## 2.3.2

### Patch Changes

- update gradient canvas when pixelDensity changes

## 2.3.1

### Patch Changes

- support missing props for the gradient

## 2.3.0

### Minor Changes

- rollback to react v18 & add react v19 app example.

## 2.1.3

### Patch Changes

- fix ShaderGradientStatelessCanvas pixelDensity prop (useQueryState)

## 2.1.2

### Patch Changes

- fix

## 2.1.1

### Patch Changes

- props.shader support (defaults, positionMix)

## 2.1.0

### Minor Changes

- ui.ShaderGradientStateless

## 2.0.29

### Patch Changes

- use defaultEnvBasePath

## 2.0.28

### Patch Changes

- fix defaultEnvBasePath

## 2.0.27

### Patch Changes

- fix gradientCanvas id

## 2.0.26

### Patch Changes

- id gradientCanvas

## 2.0.25

### Patch Changes

- ShaderGradientCanvas.threshold prop

## 2.0.24

### Patch Changes

- lazyLoad prop added

## 2.0.23

### Patch Changes

- add custom envBasePath feature

## 2.0.22

### Patch Changes

- update presets

## 2.0.21

### Patch Changes

- separate @shadergradient/ui

## 2.0.20

### Patch Changes

- ShaderGradientUI (only for framer esm)

## 2.0.19

### Patch Changes

- update .npmignore

## 2.0.18

### Patch Changes

- .npmignore

## 2.0.17

### Patch Changes

- ShaderGradientUI

## 2.0.16

### Patch Changes

- Adding of the className into the ShaderGradientCanvas

## 2.0.15

### Patch Changes

- minify: false

## 2.0.14

### Patch Changes

- splitting: false (tsup.framer.config.ts)

## 2.0.13

### Patch Changes

- restore minify & splitting

## 2.0.12

### Patch Changes

- unexport updateGradientState

## 2.0.11

### Patch Changes

- fix type err

## 2.0.10

### Patch Changes

- export updateGradientState

## 2.0.9

### Patch Changes

- bundle zustand on framer build

## 2.0.8

### Patch Changes

- @shadergradient/react/stateless

## 2.0.7

### Patch Changes

- pointerEvents prop

## 2.0.6

### Patch Changes

- fragmentSphere

## 2.0.5

### Patch Changes

- animate prop

## 2.0.4

### Patch Changes

- fix rotation (radian)

## 2.0.3

### Patch Changes

- vertexSphere, Framer noise controls

## 2.0.2

### Patch Changes

- dampingFactor to smoothTime

## 2.0.1

### Patch Changes

- sync envPreset & lightType

## 2.0.0

### Major Changes

- @shadergradient/react

## 1.3.6

### Patch Changes

- FramerShaderGradient

## 1.3.5

### Patch Changes

- restore grain prop

## 1.3.4

### Patch Changes

- restore urlString prop

## 1.3.3

### Patch Changes

- fixs

## 1.3.2

### Patch Changes

- fix ShaderGradientCanvas

## 1.3.1

### Patch Changes

- restore ShaderGradientCanvas

## 1.3.0

### Minor Changes

- separate framer bundle & use the latest three.js

## 1.2.14

### Patch Changes

- upgrade three.js & fix shader chunk issue

## 1.2.13

### Patch Changes

- upgrade three-stdlib to ^2.30.1

## 1.2.12

### Patch Changes

- include Placeholder

## 1.2.11

### Patch Changes

- grainBlending property

## 1.2.10

### Patch Changes

- minify

## 1.2.9

### Patch Changes

- fix external deps

## 1.2.8

### Patch Changes

- new base for npm
