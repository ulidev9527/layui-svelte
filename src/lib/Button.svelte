<script lang="ts">
	import "./styles/base.css";
	import "./styles/var.css";
	import "./styles/modules/button.css";
	import "./styles/modules/theme.css";
    import type { T_LAYUI_COLOR } from "./const.svelte";

	type ButtonSize = "" | "lg" | "sm" | "xs";

	let {
		color = "green",
		size = "" as ButtonSize,
		border = false,
		radius = false,
		fluid = false,
		disabled = false,
		children,
	}: {
		color?: T_LAYUI_COLOR;
		size?: ButtonSize;
		border?: boolean;
		radius?: boolean;
		fluid?: boolean;
		disabled?: boolean;
		children?: any;
		[key: string]: any;
	} = $props();

	let className = $derived(() => {
		let cls = "layui-btn";

		if (border) {
			cls += ` layui-btn-primary`;
		}
		if (!disabled) {
			if (border) cls += ` layui-border layui-border-${color}`;
			else cls += ` layui-bg-${color}`;
		}
		if (size) cls += ` layui-btn-${size}`;
		if (radius) cls += " layui-btn-radius";
		if (fluid) cls += " layui-btn-fluid";
		if (disabled) cls += " layui-btn-disabled";
		return cls;
	});
</script>

<button class={className()}>
	{@render children?.()}
</button>
