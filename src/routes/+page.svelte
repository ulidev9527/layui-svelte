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
    import FormInputDemo from "./FormInputDemo.svelte";

	class MenuItem {
		constructor(
			id: string,
			name: string,
			component?: any,
			children?: MenuItem[],
		) {
			this.id = id;
			this.name = name;
			this.component = component;
			this.children = children;
		}

		id: string;
		name: string;
		component?: any;
		children?: MenuItem[];
	}

	const menus: MenuItem[] = [
		new MenuItem("home", "主页", null),
		new MenuItem("anim", "Anim 动画", AnimDemo),
		new MenuItem("badge", "Badge 徽章", BadgeDemo),
		new MenuItem("button", "Button 按钮", ButtonDemo),
		new MenuItem("form", "Form 表单", undefined, [
			new MenuItem("form-basic", "基础表单", FormDemo),
			new MenuItem("form-input", "输入框", FormInputDemo),
			new MenuItem("form-select", "下拉选择", null),
			new MenuItem("form-checkbox", "复选框", null),
		]),
		new MenuItem("grid", "Grid 栅格", GridDemo),
		new MenuItem("icon", "Icon 图标", IconDemo),
		new MenuItem("layout", "Layout 布局", LayoutDemo),
		new MenuItem("progress", "Progress 进度条", ProgressDemo),
		new MenuItem("timeline", "Timeline 时间线", TimelineDemo),
	];

	let currentMenu = $state(menus[0]);
	let currentId = $state("home");
	onMount(() => {
		const updateHash = () => {
			var targetId = location.hash.slice(1) || "home";
			if (currentId == targetId) return;
			currentId = targetId;

			for (const menu of menus) {
				if (currentId == menu.id) {
					currentMenu = menu;
					break;
				}
				if (menu.children) {
					const child = menu.children.find(
						(c: any) => c.id === currentId,
					);
					if (child) {
						currentMenu = child;
						break;
					}
				}
			}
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
				{#if menu.children}
					<NavItem
						hasChild={menu.children != null}
						active={menu.children == null
							? currentId == menu.id
							: menu.children.some((c) => currentId == c.id)}
					>
						<a href="#{menu.children[0].id}">{menu.name}</a>
						<dl class="layui-nav-child">
							{#each menu.children as child}
								<dd
									class={currentId === child.id
										? "layui-this"
										: ""}
								>
									<a href="#{child.id}">{child.name}</a>
								</dd>
							{/each}
						</dl>
					</NavItem>
				{:else}
					<NavItem active={currentId === menu.id}>
						<a href="#{menu.id}">{menu.name}</a>
					</NavItem>
				{/if}
			{/each}
		</Nav>
	</Side>
	<LayoutBody>
		<p>
			{currentId}-{currentMenu.name}
		</p>
		<div style="padding: 15px;">
			{#if currentMenu?.component}
				<currentMenu.component />
			{:else}
				<p>待实现</p>
			{/if}
		</div>
	</LayoutBody>
</Layout>
