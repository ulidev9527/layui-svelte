<script lang="ts">
	let { children, ...props }: any = $props();
</script>

<form class="layui-form" {...props}>
	{@render children?.()}
</form>
