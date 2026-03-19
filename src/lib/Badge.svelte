<script lang="ts">
	import "./styles/base.css";
	import "./styles/var.css";
	import "./styles/modules/badge.css";
	import type { T_LAYUI_COLOR } from "./const.svelte";

	type BadgeType = "default" | "rim" | "dot";

	let {
		type = "default" as BadgeType,
		color = "" as T_LAYUI_COLOR,
		children,
		...props
	}: {
		type?: BadgeType;
		color?: T_LAYUI_COLOR;
		children?: any;
		[key: string]: any;
	} = $props();

	let classResult = $derived(() => {
		var cls = "";

		// type
		switch (type) {
			case "dot": {
				cls = "layui-badge-dot";
				break;
			}
			case "rim": {
				cls = "layui-badge-rim";
				break;
			}
			default: {
				cls = "layui-badge";
				break;
			}
		}

		// color
		if (color != "") {
			cls += ` layui-bg-${color}`;
		}
		return cls;
	});
</script>

<span class={classResult()} {...props}>
	{#if type != "dot"}
		{@render children?.()}
	{/if}
</span>
