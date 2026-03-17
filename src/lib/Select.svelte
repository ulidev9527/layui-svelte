<script lang="ts">
	let { value = $bindable(''), children, ...props }: any = $props();
</script>

<select class="layui-select" style="display: block;" bind:value {...props}>
	{@render children?.()}
</select>
