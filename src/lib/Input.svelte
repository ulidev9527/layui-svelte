<script lang="ts">
	import "./styles/base.css";
	import "./styles/var.css";
	import "./styles/modules/form.css";

	export let id = "";
	export let name = "";
	export let value: string = "";
	export let placeholder: string = "";
</script>

<input
	id={id != "" ? id : crypto.randomUUID().slice(0, 8)}
	{name}
	class="layui-input"
	bind:value
	{placeholder}
/>
