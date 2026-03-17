<script lang="ts">
	import {
		Layout,
		LayoutHeader,
		LayoutBody,
		LayoutFooter,
		Card,
	} from "$lib";
    import Side from "$lib/Side.svelte";
</script>

<h1>布局 Layout</h1>

<Card header="后台布局示例">
	<Layout>
		<LayoutHeader>
			<div class="layui-logo layui-hide-xs layui-bg-black">
				Layout Demo
			</div>
		</LayoutHeader>
		<Side>
			<div class="layui-side-scroll">侧边栏</div>
		</Side>
		<LayoutBody>
			<div style="padding: 15px;">内容区域</div>
		</LayoutBody>
		<LayoutFooter>底部区域</LayoutFooter>
	</Layout>
</Card>
