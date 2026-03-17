<script lang="ts">
	let { children, ...props }: any = $props();
</script>

<dl class="layui-nav-child" {...props}>
	{@render children?.()}
</dl>
