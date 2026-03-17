<script lang="ts">
	import { Icon, Card } from "$lib";
</script>

<h1>图标 Icon</h1>

<Card header="常用图标">
	<Icon type="success" />
	<Icon type="error" />
	<Icon type="question" />
	<Icon type="github" />
	<Icon type="gitee" />
	<Icon type="moon" />
	<Icon type="disabled" />
</Card>

<Card header="不同尺寸">
	<Icon type="success" size={16} />
	<Icon type="success" size={24} />
	<Icon type="success" size={32} />
	<Icon type="success" size={48} />
</Card>

<Card header="不同颜色">
	<Icon type="success" color="#5FB878" size={32} />
	<Icon type="error" color="#FF5722" size={32} />
	<Icon type="question" color="#FFB800" size={32} />
	<Icon type="github" color="#333" size={32} />
</Card>
