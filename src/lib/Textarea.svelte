<script lang="ts">
	import './styles/base.css';
	import './styles/var.css';
	import './styles/modules/form.css';

	let { value = $bindable(''), ...props }: any = $props();
</script>

<textarea class="layui-textarea" bind:value {...props}></textarea>
