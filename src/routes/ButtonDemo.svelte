<script lang="ts">
	import { Button, Card } from "$lib";

	const colors = ["green", "blue", "orange", "red", "purple"] as const;
	let currentColor = $state<(typeof colors)[number]>("green");

	function changeColor() {
		const index = colors.indexOf(currentColor);
		currentColor = colors[(index + 1) % colors.length];
	}
</script>

<h1>按钮 Button</h1>

<Card header="按钮类型">
	<div style="margin-bottom: 10px;">
		<Button>默认按钮</Button>
		<Button type="primary">主要按钮</Button>
		<Button type="normal">百搭按钮</Button>
		<Button type="warm">暖色按钮</Button>
		<Button type="danger">危险按钮</Button>
		<Button type="disabled">禁用按钮</Button>
	</div>
	<div>
		<Button type="primary" border="green">主色边框</Button>
		<Button type="primary" border="blue">蓝色边框</Button>
		<Button type="primary" border="orange">橙色边框</Button>
		<Button type="primary" border="red">红色边框</Button>
		<Button type="primary" border="purple">紫色边框</Button>
		<Button type="primary" border="default">普通边框</Button>
	</div>
</Card>

<Card header="按钮尺寸">
	<Button size="lg">大型按钮</Button>
	<Button>默认按钮</Button>
	<Button size="sm">小型按钮</Button>
	<Button size="xs">超小按钮</Button>
</Card>

<Card header="其他样式">
	<div style="margin-bottom: 10px;">
		<Button radius>圆角按钮</Button>
		<Button type="primary" radius>圆角主要</Button>
	</div>
	<Button fluid>流体按钮（宽度100%）</Button>
</Card>

<Card header="交互示例">
	<Button type="primary" border={currentColor} onclick={changeColor}>
		点击切换颜色 (当前: {currentColor})
	</Button>
</Card>
