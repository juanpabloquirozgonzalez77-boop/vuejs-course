<template>
    <h1 ref="removing">Child Component</h1>
</template>

<script> 
    export default {
        name: 'life-comp',
        beforeUnmount() {
            console.log("Data beforeUnmount", this.$refs["removing"])
        },
        unmounted() {
            console.log('Data unmount',this.$refs["removing"]);
        },
    }
</script>