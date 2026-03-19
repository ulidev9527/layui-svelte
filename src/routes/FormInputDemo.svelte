<script>
  import Icon from "$lib/Icon.svelte";
  import { Button, Card, FormItem, Input } from "../lib";
</script>

<FormItem label="基础文本框">
  <Input />
</FormItem>
<FormItem label="占位符">
  <Input placeholder="无内容占位" />
</FormItem>
<FormItem label="禁用">
  <Input disabled value="此文本框已禁用" />
</FormItem>
<FormItem label="只读">
  <Input readonly value="这是一个只读内容" />
</FormItem>
<FormItem label="长度限制">
  <Input minlength={5} value="最小长度5" placeholder="最小长度5" />
  <hr />
  <Input maxlength={5} value="最大长度5" placeholder="最大长度5" />
</FormItem>
<FormItem label="清空">
  <Input clearable value="这个可以一键清空" placeholder="清空" />
</FormItem>
<FormItem label="前缀/后缀">
  <Input prefix="prefix" placeholder="前缀" />
  <hr />
  <Input suffix="suffix" placeholder="后缀" />
  <hr />
  <Input prefix="prefix" suffix="suffix" placeholder="前缀/后缀" />
  <hr />
  <Input placeholder="自定义片段">
    {#snippet prefix()}
      <Icon type="android"></Icon>
    {/snippet}
    {#snippet suffix()}
      <Icon type="ios"></Icon>
    {/snippet}
  </Input>
  <hr />
  <Input clearable value="这个可以一键清空" placeholder="清空">
    {#snippet prefix()}
      <Icon type="android"></Icon>
    {/snippet}
    {#snippet suffix()}
      <Icon type="ios"></Icon>
    {/snippet}
  </Input>
  <hr />
  <Input placeholder="按钮">
    {#snippet prefix()}
      <Button>按钮</Button>
    {/snippet}
    {#snippet suffix()}
      <Button size="lg">按钮</Button>
    {/snippet}
  </Input>
</FormItem>
<FormItem label="密码框">
  <Input type="password" placeholder="请输入密码" />
  <hr />
  <Input type="password" placeholder="显隐" passwdeye />
  <hr />
  <Input type="password" placeholder="显隐+清空" passwdeye clearable />
</FormItem>

<FormItem label="数字框">
  <Input type="number" placeholder="数字" />
  <hr />
  <Input type="number" min={100} placeholder="最小100" />
  <hr />
  <Input type="number" max={100} placeholder="最大100" />
  <hr />
  <Input type="number" min={100} max={200} placeholder="最小100,最大200" />
</FormItem>
