<script lang="ts">
	let { children, ...props }: any = $props();
</script>

<div class="layui-side layui-bg-black" {...props}>
	{@render children?.()}
</div>
