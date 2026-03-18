<script lang="ts">
	import { Layout, LayoutHeader, Side, LayoutBody, Nav, NavItem } from "$lib";
	import ButtonDemo from "./ButtonDemo.svelte";
	import BadgeDemo from "./BadgeDemo.svelte";
	import ProgressDemo from "./ProgressDemo.svelte";
	import TimelineDemo from "./TimelineDemo.svelte";
	import LayoutDemo from "./LayoutDemo.svelte";
	import GridDemo from "./GridDemo.svelte";
	import IconDemo from "./IconDemo.svelte";
	import FormDemo from "./FormDemo.svelte";
	import { onMount } from "svelte";
    import AnimDemo from "./AnimDemo.svelte";

	let current = $state("home");

	const menus = [
		{ id: "anim", name: "Anim 动画", component: AnimDemo },
		{ id: "badge", name: "Badge 徽章", component: BadgeDemo },
		{ id: "button", name: "Button 按钮", component: ButtonDemo },
		{ id: "form", name: "Form 表单", component: FormDemo },
		{ id: "grid", name: "Grid 栅格", component: GridDemo },
		{ id: "icon", name: "Icon 图标", component: IconDemo },
		{ id: "layout", name: "Layout 布局", component: LayoutDemo },
		{ id: "progress", name: "Progress 进度条", component: ProgressDemo },
		{ id: "timeline", name: "Timeline 时间线", component: TimelineDemo },
	];

	const currentMenu = $derived(menus.find((m) => m.id === current));

	onMount(() => {
		const updateHash = () => {
			current = location.hash.slice(1) || "home";
		};
		updateHash();
		window.addEventListener("hashchange", updateHash);
		return () => window.removeEventListener("hashchange", updateHash);
	});
</script>

<Layout>
	<LayoutHeader>
		<div class="layui-logo layui-hide-xs layui-bg-black">Layui Svelte</div>
	</LayoutHeader>
	<Side>
		<Nav tree>
			{#each menus as menu}
				<NavItem active={current === menu.id}>
					<a href="#{menu.id}">{menu.name}</a>
				</NavItem>
			{/each}
		</Nav>
	</Side>
	<LayoutBody>
		<div style="padding: 15px;">
			{#if current === "home"}
				<h1>Layui Svelte 组件库</h1>
				<p>基于 Layui CSS 的 Svelte 5 组件库</p>
				<p>点击左侧菜单查看各组件示例</p>
			{:else if currentMenu}
				<currentMenu.component />
			{:else}
				<p>待实现</p>
			{/if}
		</div>
	</LayoutBody>
</Layout>
