export const LAYUI_COLORS = ["", "red", "orange", "green", "blue", "purple", "black", "gray"] as const;

export type ColorType = typeof LAYUI_COLORS[number];

export  type GrayType =
    "" |
    "100" |
    "200" |
    "300" |
    "400" |
    "500" |
    "600" |
    "700" |
    "800" |
    "900";

export  type AnimType =
    "" |
    "layui-anim-down" |
    "layui-anim-up" |
    "layui-anim-downbit" |
    "layui-anim-upbit" |
    "layui-anim-scale" |
    "layui-anim-scaleSpring" |
    "layui-anim-scalesmall" |
    "layui-anim-scalesmall-spring" |
    "layui-anim-fadein" |
    "layui-anim-fadeout" |
    "layui-anim-rotate";
