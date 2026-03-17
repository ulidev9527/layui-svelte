<script lang="ts">
	import './styles/base.css';
	import './styles/var.css';
	import './styles/modules/layout.css';

	let { children, ...props }: any = $props();
</script>

<div class="layui-row" {...props}>
	{@render children?.()}
</div>
