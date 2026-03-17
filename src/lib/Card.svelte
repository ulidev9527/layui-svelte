<script lang="ts">
	import "./styles/base.css";
	import "./styles/var.css";
	import "./styles/modules/panel.css";

	export let header: string = "";
	export let children: any;
</script>

<div class="layui-card">
	{#if header}
		<div class="layui-card-header">{header}</div>
	{/if}
	<div class="layui-card-body">
		{@render children?.()}
	</div>
</div>
