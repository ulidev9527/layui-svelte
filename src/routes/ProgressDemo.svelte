<script lang="ts">
	import { Progress, Card } from "$lib";
</script>

<h1>进度条 Progress</h1>

<Card header="进度条示例">
	<Progress percent={30} />
	<Progress percent={60} big={true} />
	<Progress percent={100} showText={false} />
</Card>
