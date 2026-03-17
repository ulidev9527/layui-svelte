<script lang="ts">
	import './styles/base.css';
	import './styles/var.css';
	import './styles/modules/progress.css';

	let { percent = 0, showText = true, big = false, ...props }: any = $props();
</script>

<div class="layui-progress{big ? ' layui-progress-big' : ''}" {...props}>
	<div class="layui-progress-bar" style="width: {percent}%;">
		{#if showText && big}
			<span class="layui-progress-text">{percent}%</span>
		{/if}
	</div>
	{#if showText && !big}
		<span class="layui-progress-text">{percent}%</span>
	{/if}
</div>
