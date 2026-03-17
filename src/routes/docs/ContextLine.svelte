<script lang="ts">
    import { Col, Row, Tab, TabTitle, TabContent } from "$lib/index.js";

    export let title: string;
    export let code: string;
</script>

<Row>
    <Col size="xs2">{title}</Col>
    <Col size="xs10">
        <Tab>
            <svelte:fragment slot="title">
                <!-- <TabTitle>预览</TabTitle>
                <TabTitle>代码</TabTitle> -->
            </svelte:fragment>
            <svelte:fragment slot="content">
                <!-- <TabContent><slot /></TabContent>
                <TabContent>{code}</TabContent> -->
                <slot></slot>
            </svelte:fragment>
        </Tab>
    </Col>
</Row>
