<script lang="ts">
	let { children, ...props }: any = $props();
</script>

<div class="layui-body" {...props}>
	{@render children?.()}
</div>
