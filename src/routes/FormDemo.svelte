<script lang="ts">
	import {
		Form,
		FormItem,
		Input,
		Textarea,
		Select,
		Button,
		Card,
		Checkbox,
	} from "$lib";

	let username = $state("");
	let phone = $state("");
	let email = $state("");
	let password = $state("");
	let number = $state("");
	let url = $state("");
	let interest = $state("1");
	let city = $state("");
	let desc = $state("");
	let agree = $state(false);
	let hobby1 = $state(false);
	let hobby2 = $state(true);

	function resetForm() {
		username = "";
		phone = "";
		email = "";
		password = "";
		number = "";
		url = "";
		interest = "1";
		city = "";
		desc = "";
		agree = false;
		hobby1 = false;
		hobby2 = true;
	}
</script>

<h1>表单 Form</h1>

<Card header="基础表单">
	<Form>
		<FormItem id="name" label="用户名" layout="inline">
			<Input bind:value={username} placeholder="请输入用户名" />
		</FormItem>
		<FormItem>
			<Input placeholder="2" />
		</FormItem>
		<FormItem id="interest" label="兴趣">
			<Select bind:value={interest}>
				<option value="">请选择</option>
				<option value="0">写作</option>
				<option value="1">阅读</option>
				<option value="2">游戏</option>
				<option value="3">音乐</option>
			</Select>
		</FormItem>
		<FormItem id="city" label="城市">
			<Select bind:value={city}>
				<option value="">请选择</option>
				<option value="beijing">北京</option>
				<option value="shanghai">上海</option>
				<option value="guangzhou">广州</option>
			</Select>
		</FormItem>
		<FormItem id="desc" label="描述">
			<Textarea bind:value={desc} placeholder="请输入描述" />
		</FormItem>
		<FormItem id="hobby" label="爱好">
			<Checkbox bind:checked={hobby1} title="写作" />
			<Checkbox bind:checked={hobby2} title="阅读" />
		</FormItem>
		<FormItem id="user_p" label="协议">
			<Checkbox bind:checked={agree} title="同意用户协议" />
		</FormItem>
		<FormItem>
			<Button color="green">提交</Button>
			<Button onclick={resetForm}>重置</Button>
		</FormItem>
	</Form>
</Card>
