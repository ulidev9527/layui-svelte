<script lang="ts">
	import { Timeline, Card } from "$lib";
</script>

<h1>时间线 Timeline</h1>

<Card header="时间线示例">
	<Timeline items={[
		{ title: '2024-03-17', content: '创建项目' },
		{ title: '2024-03-16', content: '需求分析' },
		{ title: '2024-03-15', content: '项目启动' }
	]} />
</Card>
