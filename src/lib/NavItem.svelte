<script lang="ts">
	let { active = false, children, ...props }: any = $props();

	let className = $derived(() => {
		let cls = 'layui-nav-item';
		if (active) cls += ' layui-this';
		return cls;
	});
</script>

<li class={className()} {...props}>
	{@render children?.()}
</li>
