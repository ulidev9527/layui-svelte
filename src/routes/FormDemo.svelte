<script lang="ts">
	import { Form, FormItem, Input, Textarea, Select, Button, Card, Checkbox } from "$lib";

	let username = $state('');
	let phone = $state('');
	let email = $state('');
	let password = $state('');
	let number = $state('');
	let url = $state('');
	let interest = $state('1');
	let city = $state('');
	let desc = $state('');
	let agree = $state(false);
	let hobby1 = $state(false);
	let hobby2 = $state(true);



</script>

<h1>表单 Form</h1>

<Card header="基础表单">
	<Form>
		<FormItem label="用户名">
			<Input bind:value={username} placeholder="请输入用户名" />
		</FormItem>
		<FormItem label="手机号">
			<Input bind:value={phone} type="tel" placeholder="请输入手机号" />
		</FormItem>
		<FormItem label="邮箱">
			<Input bind:value={email} type="email" placeholder="请输入邮箱" />
		</FormItem>
		<FormItem label="密码">
			<Input bind:value={password} type="password" placeholder="6到12位字符" />
		</FormItem>
		<FormItem label="数字">
			<Input bind:value={number} type="number" placeholder="请输入数字" />
		</FormItem>
		<FormItem label="网址">
			<Input bind:value={url} type="url" placeholder="请输入网址" />
		</FormItem>
		<FormItem label="兴趣">
			<Select bind:value={interest}>
				<option value="">请选择</option>
				<option value="0">写作</option>
				<option value="1">阅读</option>
				<option value="2">游戏</option>
				<option value="3">音乐</option>
			</Select>
		</FormItem>
		<FormItem label="城市">
			<Select bind:value={city}>
				<option value="">请选择</option>
				<option value="beijing">北京</option>
				<option value="shanghai">上海</option>
				<option value="guangzhou">广州</option>
			</Select>
		</FormItem>
		<FormItem label="描述">
			<Textarea bind:value={desc} placeholder="请输入描述" />
		</FormItem>
		<FormItem label="爱好">
			<Checkbox bind:checked={hobby1} title="写作" />
			<Checkbox bind:checked={hobby2} title="阅读" />
		</FormItem>
		<FormItem label="协议">
			<Checkbox bind:checked={agree} title="同意用户协议" />
		</FormItem>
		<FormItem>
			<Button type="primary">提交</Button>
		</FormItem>
	</Form>
</Card>
