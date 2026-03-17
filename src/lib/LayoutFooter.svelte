<script lang="ts">
	let { children, ...props }: any = $props();
</script>

<div class="layui-footer" {...props}>
	{@render children?.()}
</div>
