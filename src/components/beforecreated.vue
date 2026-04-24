<template>
    <h1>beforeCreate and create</h1>
</template>

<script>
    export default { 
        name: 'beforecreated-com',
        data() {
            console.error('created')
        },
        // beforeCreate() {
        //     alert('Page loading...')
        // },
        // created() {
        //     alert('Page Loaded')
        // }
        beforeMount() {
            console.log("This is a beforeUnmount Method", this.$el)
        },
        mounted() {
            console.log("This is a Mounted Method", this.$el)
        },
    }
</script>

<style>
    h1 {
        color: rgb(235, 20, 20);
        font-weight: bold;
    }
</style>