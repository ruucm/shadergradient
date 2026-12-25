import "./chunk-35NIH65G.mjs";
import {
  propertyControls
} from "./chunk-RJXQ2OEQ.mjs";
import {
  ShaderGradient
} from "./chunk-JOED4DZX.mjs";
import "./chunk-BKMGN7IO.mjs";
import "./chunk-VWIMUFOZ.mjs";
import "./chunk-WBM42ICI.mjs";
import "./chunk-FYH5FPQG.mjs";
import "./chunk-WGOL3MLC.mjs";
import "./chunk-3II77G3F.mjs";
import "./chunk-OJ2FJ367.mjs";
import "./chunk-QVWWXOVQ.mjs";
import "./chunk-EW3CJI4E.mjs";
import "./chunk-USQFKVUW.mjs";
import "./chunk-KXZH64OP.mjs";
import "./chunk-AU32OSCX.mjs";
import "./chunk-2U7BPWZ5.mjs";
import "./chunk-3U6A2N6D.mjs";
import "./chunk-LZ3DDWYG.mjs";
import "./chunk-N6TUE7XZ.mjs";
import "./chunk-OUMQVT4Y.mjs";
import "./chunk-4NRCS6EB.mjs";
import "./chunk-X2NOPSAQ.mjs";
import "./chunk-ENMV5TRE.mjs";
import "./chunk-SQD6LYQE.mjs";
import "./chunk-6CJRRKGK.mjs";
import "./chunk-F5B5J54Z.mjs";
import "./chunk-HAQ4BSN4.mjs";
import "./chunk-EQTKUIXJ.mjs";
import "./chunk-6U4JY7N3.mjs";
import "./chunk-R2ELLGPG.mjs";
import "./chunk-OFV4WCHT.mjs";
import "./chunk-NVTGOKBX.mjs";
import "./chunk-C5H3XLCK.mjs";
import "./chunk-ROJU32FJ.mjs";
import "./chunk-FSDMBZ3P.mjs";
import "./chunk-MUNAKMTQ.mjs";
import "./chunk-74SGBI5S.mjs";
import "./chunk-FXVDLJTD.mjs";
import "./chunk-LGYLXRYF.mjs";
import "./chunk-MOJ7A2RL.mjs";
import "./chunk-CXPZ4B4W.mjs";
import "./chunk-GNHXWNDD.mjs";
import "./chunk-XTTDGOMA.mjs";
import "./chunk-C22JQWKH.mjs";
import "./chunk-3APARHCY.mjs";
import "./chunk-VZEGB6MV.mjs";
import "./chunk-SOGUIFLK.mjs";
import "./chunk-D33TV7OL.mjs";
import "./chunk-FKV4XNFG.mjs";
import "./chunk-NQ56KZQP.mjs";
import "./chunk-2WENG37W.mjs";
import "./chunk-XKHPBOGI.mjs";
import "./chunk-KUBJT5BW.mjs";
import "./chunk-RVQH4X2X.mjs";
import "./chunk-VEWRMMGY.mjs";
import "./chunk-25WPDN62.mjs";
import "./chunk-QRRZJ6IM.mjs";
import {
  formatFramerProps
} from "./chunk-ULEV7Y7T.mjs";
import "./chunk-BI5IV7LU.mjs";
import "./chunk-XS23OVEI.mjs";
import {
  ShaderGradientCanvas,
  useShaderGradientCanvasContext
} from "./chunk-EMCPPCGY.mjs";
import "./chunk-ZBOLRBXH.mjs";
import "./chunk-RVPDO3VD.mjs";
import "./chunk-BT6X4JN2.mjs";
import "./chunk-JITLJLKU.mjs";
import "./chunk-PR7ME7PU.mjs";
import {
  __objRest,
  __spreadValues
} from "./chunk-5BEQP2BQ.mjs";

// src/FramerShaderGradient.tsx
import { ControlType } from "framer";
import { jsx } from "react/jsx-runtime";
function FramerShaderGradient(_a) {
  var _b = _a, {
    position,
    rotation,
    cameraAngle,
    noise,
    canvas
  } = _b, rest = __objRest(_b, [
    "position",
    "rotation",
    "cameraAngle",
    "noise",
    "canvas"
  ]);
  const props = formatFramerProps(__spreadValues({
    position,
    rotation,
    cameraAngle,
    noise,
    canvas
  }, rest));
  return /* @__PURE__ */ jsx(ShaderGradient, __spreadValues({}, props));
}
FramerShaderGradient.propertyControls = propertyControls(ControlType);
export {
  FramerShaderGradient,
  ShaderGradientCanvas,
  useShaderGradientCanvasContext
};
