<script lang="ts">
	import "./styles/base.css";
	import "./styles/var.css";
	import "./styles/modules/form.css";

	let {  value = $bindable(""), ...props }: any = $props();
</script>

<input class="layui-input" bind:value {...props} />
