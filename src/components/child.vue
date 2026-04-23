<template>
    <!-- <h1>child components</h1> -->
    <!-- <h3>{{ name }}</h3>
    <h3>{{ user.email }}</h3>
    <button v-on:click="getData()">Call the function</button> -->
    <!-- <ul>
        <li v-for="item in users" :key="item.email">
            <NewUser :data="item" />
        </li>

    </ul>
    <div>
        <h1 v-html="emailAddress"></h1>
        <div v-html="id"></div>
    </div> -->
    <h1>Class Binding</h1>
    <h3 :class="{ yellow: color }">Dynamic class</h3>
    <button v-on:click="color = !color">Change the color</button>

</template>

<script>
    // import NewUser from './NewUser.vue'

    export default {
        name: 'child-components',
        props: {
            name: String,
            user: Object,
            getData: Function
        },
        data() {
            return {
                // users: [
                //     {
                //         name: 'Jackson',
                //         email: 'jackson454@gmail.com'
                //     },
                //     {
                //         name: 'James',
                //         email: 'james456@gmail.com'
                //     },
                //     {
                //         name: 'Henry',
                //         email: 'henry@gmail.com'
                //     },
                //     {
                //         name: 'Oliver',
                //         email: 'oliver700@gmail.com'
                //     },
                //     {
                //         name: 'Tony',
                //         email: 'tony3004@gmail.com'
                //     },
                // ],
                // namee: 'Peter',
                // emailAddress: '<h3>peter123@gmail.com</h3>',
                // id: '<h3>16465466</h3>'
                color: true
            };
        },
        components: {
            // NewUser
        }
    }
</script>

<style>
    .yellow {
        color: blue;
        font-weight: bold;
        background-color: yellow;
        width: 150px;
        height: 50px;
    }
</style>