<script lang="ts">
	import "./styles/base.css";
	import "./styles/var.css";
	import "./styles/modules/form.css";
	import { getContext } from "svelte";

	const formConfig = getContext("form-config") as any;

	let {
		id = formConfig.id || "",
		value = $bindable(""),
		placeholder = "",
	}: {
		id?: string;
		value?: string;
		placeholder?: string;
	} = $props();
</script>

<input
	id={id != "" ? id : crypto.randomUUID().slice(0, 8)}
	class="layui-input"
	bind:value
	{placeholder}
/>
