<script lang="ts">
    import type { AnimType } from "./const.svelte";
    import "./styles/modules/anim.css";

    let {
        anim = "",
        loop = false,
        class: inputClass,
        children,
        ...props
    }: {
        class?: string;
        anim?: AnimType;
        loop?: boolean;
        children?: any;
    } = $props();
</script>

<div class="layui-anim {anim} {loop ? 'layui-anim-loop' : ''} {inputClass}" {...props}>
    {@render children?.()}
</div>
