<template>
    <h1>Email: {{ email }}</h1>
    <h1>Number: {{ mobile==555 }}</h1>
    <h1>Name: {{ getName("Pablo") }}</h1>
    <h1>Data: {{ getData().email }}</h1>
    <button v-on:click="fun()">Click Here</button>
    <h1 v-on:mousemove="getConsole()">Home Page</h1>
</template>

<script>
    export default {
        name: 'PAGES',
        data() {
            return {
                email: 'abc@gmail.com',
                mobile: '5555',
            }
        },
        methods: {
            getName(name) {
                return name;
            },
            getData() {
                return {
                    email: 'abc@gmail.com',
                    Phone: +942045000,
                }   
            },
            fun() {
                alert("How are you!")
            },
            getConsole() {
                console.warn("Function is running")
            }
        },
    }
</script>

<style scoped>
    h1 {
        color: blue;
    }
</style>