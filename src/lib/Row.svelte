<script lang="ts">
	import "./styles/base.css";
	import "./styles/var.css";
	import "./styles/modules/layout.css";

	let { class: inputClass = "", children, ...props }: any = $props();
</script>

<div class={"layui-row " + inputClass} {...props}>
	{@render children?.()}
</div>
