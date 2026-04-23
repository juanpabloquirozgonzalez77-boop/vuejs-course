<template>
    <h1>Teacher Name: {{ name }}</h1>
    <button v-on:click="getUser(username)">Get the name</button>
</template>

<script>
    export default {
        name: 'teacher-com',
        props: {
            name: String,
            getUser: Function
        },
        data() {
            return {
                username: 'clark',
            }
        }
    }
</script>

<style>
    h1 {
        font-weight: normal;
    }
</style>