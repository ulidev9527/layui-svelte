<script lang="ts">
	import "./styles/base.css";
	import "./styles/var.css";
	import "./styles/modules/icon.css";
	import type { T_LAYUI_ICON } from "./const.svelte";
	import type { HTMLBaseAttributes } from "svelte/elements";

	interface IconElementAttr extends HTMLBaseAttributes {
		type?: T_LAYUI_ICON;
		size?: number;
		color?: string;
	}

	let { type = "", size, color, ...props }: IconElementAttr = $props();

	let className = $derived(() => {
		let cls = "layui-icon";
		if (type) cls += ` layui-icon-${type}`;
		return cls;
	});

	let style = $derived(() => {
		let s = "";
		if (size) s += `font-size: ${size}px;`;
		if (color) s += `color: ${color};`;
		return s;
	});
</script>

<i class={className()} style={style()} {...props as any}></i>
