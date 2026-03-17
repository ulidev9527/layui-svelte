<script lang="ts">
	import './styles/base.css';
	import './styles/var.css';
	import './styles/modules/form.css';

	let { checked = $bindable(false), title = '', skin = '', disabled = false, ...props }: any = $props();

	let className = $derived(() => {
		let cls = 'layui-form-checkbox';
		if (checked) cls += ' layui-form-checked';
		if (disabled) cls += ' layui-checkbox-disabled';
		if (skin) cls += ` layui-checkbox-${skin}`;
		return cls;
	});

	function toggle() {
		if (!disabled) checked = !checked;
	}
</script>

<div class={className()} onclick={toggle} {...props}>
	<div>{title}</div>
	<i class="layui-icon layui-icon-ok"></i>
</div>
