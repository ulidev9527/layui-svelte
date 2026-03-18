<script lang="ts">
	let {
		active = false,
		hasChild = false,
		children,
		...props
	}: {
		active?: boolean;
		hasChild?: boolean;
		children: any;
	} = $props();

	let className = $derived(() => {
		let cls = "layui-nav-item";
		if (active) {
			cls += hasChild ? " layui-nav-itemed" : " layui-this";
		}
		return cls;
	});
</script>

<li class={className()} {...props}>
	{@render children?.()}
</li>
