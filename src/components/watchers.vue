<template>
    <h1>Watchers</h1>
    <h2>{{ counter }}</h2>
    <button v-on:click="counter = counter + 1">+</button>
    <button v-on:click="counter = counter - 1">-</button>
    <Childslot>
        <template v-slot:header><h1>First Heading</h1></template>
        <template v-slot:section><h1>Product Name</h1></template>
        <template v-slot:main><h1>Price$</h1></template>
        <template v-slot:footer><button>Buy Now</button></template>
    </Childslot>
    <Childslot>
        <template v-slot:header><h1>First Heading</h1></template>
        <template v-slot:section><h1>Product Name</h1></template>
        <template v-slot:main><h1>Price$</h1></template>
        <template v-slot:footer><button>Buy Now</button></template>
    </Childslot>
</template>

<script>
    import Childslot from './childslot.vue';

    export default {
        name: 'watchers - com',
        data() {
            return {
                counter: 0
            }
        },
        watch: {
            counter(num) {
                if(num > 10) {
                    alert('Maximum number is 10');
                    this.counter;
                }
            }
        },
        components: {Childslot}
    }
</script>