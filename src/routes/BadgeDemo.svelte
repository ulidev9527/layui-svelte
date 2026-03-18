<script lang="ts">
	import { Badge, Card, LAYUI_COLORS } from "$lib";
	import Button from "$lib/Button.svelte";
</script>

<h1>徽章 Badge</h1>
<Card header="基础">
	<Badge>默认</Badge>
	<Badge type="dot"></Badge>
	<Badge type="rim">12</Badge>
</Card>

<Card header="颜色">
	{#each LAYUI_COLORS as color}
		<Badge style="margin-right:10px" {color}
			>{color == "" ? "默认" : color}</Badge
		>
	{/each}
	<hr />
	{#each LAYUI_COLORS as color}
		<Badge style="margin-right:10px" {color} type="dot"></Badge>
	{/each}
	<hr />
	{#each LAYUI_COLORS as color}
		<Badge style="margin-right:10px" {color} type="rim">{101}</Badge>
	{/each}
</Card>

<Card header="搭配">
	<Button>
		点击数<Badge color="gray">10</Badge>
	</Button>
	<Button>
		提升<Badge type="dot" color="purple">111</Badge>
	</Button>
</Card>
