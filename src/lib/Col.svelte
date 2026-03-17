<script lang="ts">
	type ColSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

	let { xs, sm, md, lg, children, ...props }: {
		xs?: ColSpan;
		sm?: ColSpan;
		md?: ColSpan;
		lg?: ColSpan;
		children?: any;
		[key: string]: any;
	} = $props();

	let className = $derived(() => {
		let cls = '';
		if (xs) cls += ` layui-col-xs${xs}`;
		if (sm) cls += ` layui-col-sm${sm}`;
		if (md) cls += ` layui-col-md${md}`;
		if (lg) cls += ` layui-col-lg${lg}`;
		return cls.trim();
	});
</script>

<div class={className()} {...props}>
	{@render children?.()}
</div>
