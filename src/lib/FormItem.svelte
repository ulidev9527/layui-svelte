<script lang="ts">
	let { label, children, ...props }: any = $props();
</script>

<div class="layui-form-item" {...props}>
	{#if label}
		<label class="layui-form-label">{label}</label>
	{/if}
	<div class="layui-input-block">
		{@render children?.()}
	</div>
</div>
