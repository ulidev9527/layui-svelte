<script lang="ts">
	import "./styles/base.css";
	import "./styles/var.css";
	import "./styles/modules/form.css";
	import "./styleex/input.css";
	import { getContext, type Snippet } from "svelte";
	import type { HTMLInputAttributes } from "svelte/elements";
	import Icon from "./Icon.svelte";
	import Page from "../routes/+page.svelte";

	interface InputElemAttr
		extends Omit<HTMLInputAttributes, "prefix" | "suffix"> {
		suffix?: string | Snippet;
		prefix?: string | Snippet;
		passwdeye?: boolean;
		clearable?: boolean;
	}

	const formConfig = getContext("form-config") as any;

	let {
		id = formConfig?.id || "",
		value = $bindable(""),
		clearable = false,
		prefix = undefined,
		suffix = undefined,
		passwdeye = false,
		...props
	}: InputElemAttr = $props();

	let isPasswdShow = $state(false);

	function handle_clear() {
		console.log("clear");
		value = "";
	}

	function handle_passwd_switch(isShow: boolean) {
		isPasswdShow = isShow;
		console.log("passwd", isShow);
	}

	function handle_on_input(e: Event) {
		let inputElem = e.target as HTMLInputElement;
	}

	function handle_on_input_unfouce(e: Event) {
		let inputElem = e.target as HTMLInputElement;
		let val = inputElem.value;

		if (props.type === "number") {
			let num = Number(val);

			if (props.min !== undefined) {
				let min = Number(props.min);
				if (isNaN(min)) console.error("min is Nan", props.min);
				else if (num < min) val = String(props.min);
			}

			if (props.max !== undefined) {
				let max = Number(props.max);
				if (isNaN(max)) console.error("max is Nan", props.max);
				else if (num > max) val = String(props.max);
			}
			value = val;
		}
	}

	const isAllowShowClear = $derived(() => {
		return clearable && value;
	});
</script>

<div class="layui-input-wrap">
	<!-- 前缀 -->
	{#if prefix}
		<div class="layui-input-prefix">
			{#if typeof prefix == "string"}
				{prefix}
			{:else if typeof prefix == "function"}
				{@render prefix()}
			{/if}
		</div>
	{/if}

	<!-- 输入框本体 -->
	<input
		class="layui-input"
		bind:value
		oninput={handle_on_input}
		onfocusout={handle_on_input_unfouce}
		{...props}
		type={passwdeye
			? isPasswdShow
				? "text"
				: "password"
			: props.type || "text"}
	/>

	<!-- 后缀 -->
	{#if suffix || isAllowShowClear() || passwdeye}
		<div class="layui-input-suffix">
			<!-- 清空按钮 -->
			{#if isAllowShowClear()}
				<Icon onclick={handle_clear} type="clear" />
			{/if}

			<!-- 密码显隐 -->
			{#if passwdeye}
				{#if isPasswdShow}
					<Icon
						onclick={() => handle_passwd_switch(false)}
						type="eye"
					/>
				{:else}
					<Icon
						onclick={() => handle_passwd_switch(true)}
						type="eye-invisible"
					/>
				{/if}
			{/if}

			<!-- 后缀 -->
			{#if suffix}
				{#if typeof suffix == "string"}
					{suffix}
				{:else if typeof suffix == "function"}
					{@render suffix()}
				{/if}
			{/if}
		</div>
	{/if}
</div>
