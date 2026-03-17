<script lang="ts">
	import './styles/base.css';
	import './styles/var.css';
	import './styles/modules/timeline.css';

	let { items = [], ...props }: any = $props();
</script>

<ul class="layui-timeline" {...props}>
	{#each items as item}
		<li class="layui-timeline-item">
			<i class="layui-icon layui-timeline-axis">&#xe63f;</i>
			<div class="layui-timeline-content">
				<div class="layui-timeline-title">{item.title}</div>
				{#if item.content}
					<div>{item.content}</div>
				{/if}
			</div>
		</li>
	{/each}
</ul>
