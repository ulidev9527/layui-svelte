<script lang="ts">
    import type { AnimType } from "$lib";
    import Anim from "$lib/Anim.svelte";
    import Col from "$lib/Col.svelte";
    import Row from "$lib/Row.svelte";

    let anims: AnimType[] = [
        "layui-anim-down",
        "layui-anim-up",
        "layui-anim-downbit",
        "layui-anim-upbit",
        "layui-anim-scale",
        "layui-anim-scaleSpring",
        "layui-anim-scalesmall",
        "layui-anim-scalesmall-spring",
        "layui-anim-fadein",
        "layui-anim-fadeout",
        "layui-anim-rotate",
    ];
</script>

<Row>
    {#each anims as anim}
        <Col sm={3}>
            <Anim class="anim-box" {anim} loop>{anim.replace("layui-anim-","")}</Anim>
        </Col>
    {/each}
</Row>
<style>
    :global(.anim-box) {
        display: block;
        width: 100px;
        height: 100px;
        background: #f60;
        margin: 20px;
        text-align: center;
    }
</style>
