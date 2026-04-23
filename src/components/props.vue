<template>
    <h1>Props</h1>
    <Nonprops info="Hello World" id="name" />
</template>

<script>
    import Nonprops from '../components/nonprops.vue'

    export default {
        name: 'props-nonprops.com',
        components: {Nonprops}
    }
</script>

<style>
    h1 {
        color: blueviolet;
        font-weight: bold;
        font-size: 30px;
    }
</style>