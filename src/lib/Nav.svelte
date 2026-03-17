<script lang="ts">
	import './styles/base.css';
	import './styles/var.css';
	import './styles/modules/nav.css';

	let { tree = false, children, ...props }: any = $props();

	let className = $derived(() => {
		let cls = 'layui-nav';
		if (tree) cls += ' layui-nav-tree';
		return cls;
	});
</script>

<ul class={className()} {...props}>
	{@render children?.()}
</ul>
