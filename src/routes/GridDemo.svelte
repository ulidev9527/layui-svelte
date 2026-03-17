<script lang="ts">
	import { Row, Col, Card } from "$lib";
</script>

<h1>栅格布局 Grid</h1>

<Card header="常规布局">
	<Row>
		<Col md={12}><div style="background: #009688; padding: 10px; color: #fff;">12/12</div></Col>
	</Row>
	<Row style="margin-top: 10px;">
		<Col md={6}><div style="background: #5FB878; padding: 10px; color: #fff;">6/12</div></Col>
		<Col md={6}><div style="background: #FFB800; padding: 10px; color: #fff;">6/12</div></Col>
	</Row>
	<Row style="margin-top: 10px;">
		<Col md={4}><div style="background: #1E9FFF; padding: 10px; color: #fff;">4/12</div></Col>
		<Col md={4}><div style="background: #FF5722; padding: 10px; color: #fff;">4/12</div></Col>
		<Col md={4}><div style="background: #2F4056; padding: 10px; color: #fff;">4/12</div></Col>
	</Row>
</Card>

