<script lang="ts">
    import DocLayout from "./docs/layout.svelte";
    import DocGrid from "./docs/grid.svelte";
    import DocButton from "./docs/button.svelte";
    import DocIcon from "./docs/icon.svelte";
    import DocForm from "./docs/form.svelte";
    import DocInput from "./docs/input.svelte";
    import {Header,Container,Row, Col, Menu, MenuItem} from "$lib/index.js";
    import Icon from "$lib/icon.svelte";

    let menus: [string, any, 0 | 1 | 2][] = $state([
        // [名称, 组件, 0隐藏 1默认显示 2独立显示]
        ["input/textarea", DocInput, 1],
        ["form", DocForm, 1],
        ["button", DocButton, 1],
        ["layout", DocLayout, 1],
        ["grid", DocGrid, 1],
        ["icon", DocIcon, 1],
    ]);

    function showOnly(nowM: [string, any, 0 | 1 | 2]) {
        let showAll = nowM[2] == 2;
        for (let i = 0; i < menus.length; i++) {
            let m = menus[i];
            m[2] = showAll ? 1 : m[0] === nowM[0] ? 2 : 0;
        }
    }
</script>

<Header>
    <Container></Container>
</Header>
<Container>
    <Row>
        <Col size="xs3">
            <Menu type="menu">
                {#each menus as m}
                    <MenuItem on:click={() => showOnly(m)}>
                        <Icon type={m[2] > 0 ? "eye" : "eye-invisible"} />
                        <span>{m[0]}</span>
                    </MenuItem>
                {/each}
            </Menu>
        </Col>
        <Col size="xs9">
            {#each menus as m}
                {#if m[2] > 0}
                    {@const Component = m[1]}
                    <Component />
                {/if}
            {/each}
        </Col>
    </Row>
</Container>
