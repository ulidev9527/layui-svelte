<script lang="ts">
	import { setContext } from "svelte";

	let {
		id = "",
		label = "",
		layout = "block(default)",
		wrap = false,
		children,
	}: {
		id?: string;
		label?: string;
		layout?: "block(default)" | "inline";
		wrap?: boolean;
		children?: any;
	} = $props();

	setContext("form-config", {
		get id() {
			return id;
		},
	});
</script>

<div class="layui-form-item">
	{#if label}
		<label class="layui-form-label" for={id}>{label}</label>
	{/if}
	<div
		class="{layout == 'inline'
			? 'layui-input-inline'
			: 'layui-input-block'} {wrap ? 'layui-input-wrap' : ''}"
	>
		{@render children?.({ id })}
	</div>
</div>
