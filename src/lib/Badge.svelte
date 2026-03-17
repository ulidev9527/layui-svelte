<script lang="ts">
	import './styles/base.css';
	import './styles/var.css';
	import './styles/modules/badge.css';

	let { type = 'default', children, ...props }: any = $props();

	let className = type === 'dot' ? 'layui-badge-dot' : type === 'rim' ? 'layui-badge-rim' : 'layui-badge';
</script>

<span class={className} {...props}>
	{@render children?.()}
</span>
