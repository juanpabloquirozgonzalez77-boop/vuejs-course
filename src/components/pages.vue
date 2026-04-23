<template>
    <h1>Two ways binding</h1>
    <input type="text" placeholder="Add the number" v-model="name">
    <h3>{{ name }}</h3>
</template>

<script>
    export default {
        name: 'PagesComponent',
        data() {
            return {
                name: 'Fernando'
            }
        }   
    }
</script>

<style scoped>
    h1 {
        color: green;
    }
</style>