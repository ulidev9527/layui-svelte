<script lang="ts">
	let { children, ...props }: any = $props();
</script>

<div class="layui-header" {...props}>
	{@render children?.()}
</div>
