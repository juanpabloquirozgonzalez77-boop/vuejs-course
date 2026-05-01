<template>
    <h1>beforeunmounted and unmounted</h1>
    <button v-on:click="show = !show">ToggleBar</button>
    <Lifecyclechild v-if="show"/>
</template>

<script>
    import Lifecyclechild from './lyfecyclechild.vue'

    export default { 

        name: 'beforecreated-com',
        data() {    
            return {
                counter: 0,
                show: true
            }
        },
        // beforeCreate() {
        //     alert('Page loading...')
        // },
        // created() {
        //     alert('Page Loaded')
        // }
        // beforeMount() {
        //     console.log("This is a beforeUnmount Method", this.$el)
        // },
        // mounted() {
        //     console.log("This is a Mounted Method", this.$el)
        // },
        // beforeUpdate() {
        //     console.log("beforeUpdate", this.$el)
        // }      
        // updated() {
        //     console.log("this is a mounted method", this.$el)
        // }
        components: {Lifecyclechild}
    }
</script>

<style>
    h1 {
        color: rgb(235, 20, 20);
        font-weight: bold;
    }
</style>