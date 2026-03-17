<script lang="ts">
	import './styles/base.css';
	import './styles/var.css';
	import './styles/modules/button.css';
	import './styles/modules/theme.css';

	type ButtonType = 'default' | 'primary' | 'normal' | 'warm' | 'danger' | 'disabled' | 'checked';
	type ButtonSize = '' | 'lg' | 'sm' | 'xs';
	type BorderColor = 'green' | 'blue' | 'orange' | 'red' | 'purple' | 'default';

	let {
		type = 'default' as ButtonType,
		size = '' as ButtonSize,
		border = '' as BorderColor | '',
		radius = false,
		fluid = false,
		disabled = false,
		children,
		...props
	}: {
		type?: ButtonType;
		size?: ButtonSize;
		border?: BorderColor | '';
		radius?: boolean;
		fluid?: boolean;
		disabled?: boolean;
		children?: any;
		[key: string]: any;
	} = $props();

	let className = $derived(() => {
		let cls = 'layui-btn';
		if (type !== 'default') cls += ` layui-btn-${type}`;
		if (size) cls += ` layui-btn-${size}`;
		if (border) {
			if (border === 'default') cls += ' layui-border';
			else cls += ` layui-border-${border}`;
		}
		if (radius) cls += ' layui-btn-radius';
		if (fluid) cls += ' layui-btn-fluid';
		if (disabled) cls += ' layui-btn-disabled';
		return cls;
	});
</script>

<button class={className()} {...props}>
	{@render children?.()}
</button>
