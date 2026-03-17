<script lang="ts">
	export let id = "";
	export let label: string = "";
	export let layout: "block(default)" | "inline" = "block(default)";
	export let wrap: boolean = false;
</script>

<div class="layui-form-item">
	{#if label}
		<label
			class="layui-form-label"
			for={id != "" ? id : crypto.randomUUID().slice(0, 8)}>{label}</label
		>
	{/if}
	<div
		class="{layout == 'inline'
			? 'layui-input-inline'
			: 'layui-input-block'} {wrap ? 'layui-input-wrap' : ''}"
	>
		<slot />
	</div>
</div>
