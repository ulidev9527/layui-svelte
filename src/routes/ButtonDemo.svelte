<script lang="ts">
	import { Button, Card } from "$lib";

	const btnColors: ColorType[] = [
		"red",
		"orange",
		"green",
		"blue",
		"purple",
		"black",
		"gray",
	];
</script>

<h1>按钮 Button</h1>

<Card header="默认">
	<Button>默认按钮</Button>
	<Button border>默认边框</Button>
</Card>

<Card header="颜色">
	{#each btnColors as color}
		<Button {color}>{color}</Button>
	{/each}
</Card>

<Card header="边框">
	{#each btnColors as color}
		<Button border {color}>{color}</Button>
	{/each}
</Card>

<Card header="圆角">
	{#each btnColors as color}
		<Button radius {color}>{color}</Button>
	{/each}
	<hr>
	{#each btnColors as color}
		<Button radius border {color}>{color}</Button>
	{/each}
</Card>

<Card header="按钮尺寸">
	<Button size="lg">大型按钮</Button>
	<Button>默认按钮</Button>
	<Button size="sm">小型按钮</Button>
	<Button size="xs">超小按钮</Button>
	<hr>
	<Button size="lg" border>大型按钮</Button>
	<Button border>默认按钮</Button>
	<Button size="sm" border>小型按钮</Button>
	<Button size="xs" border>超小按钮</Button>
	<hr>
	<Button size="lg" border radius>大型按钮</Button>
	<Button border radius>默认按钮</Button>
	<Button size="sm" border radius>小型按钮</Button>
	<Button size="xs" border radius>超小按钮</Button>
</Card>


<Card header="禁用">
	<Button disabled>禁用</Button>
	<Button disabled border>禁用</Button>
	<Button disabled radius>禁用</Button>
	<Button disabled radius border>禁用</Button>
</Card>

<Card header="流体">
	<Button fluid>流体按钮（宽度100%）</Button>
	<hr>
	<Button fluid border>流体按钮（宽度100%）</Button>
	<hr>
	<Button fluid radius>流体按钮（宽度100%）</Button>
	<hr>
	<Button fluid radius border>流体按钮（宽度100%）</Button>
</Card>