<script lang="ts">
	import "./styles/base.css";
	import "./styles/var.css";
	import "./styles/modules/form.css";

	let {
		value = $bindable(""),
		class: inputClass = "",
		...props
	}: {
		value?: string;
		[key: string]: any;
	} = $props();
</script>

<textarea class={"layui-textarea " + inputClass} bind:value {...props}
></textarea>
