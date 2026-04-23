<template>
    <!-- <h1 id="pages3">For Loop</h1>
    <ul>
        <li v-for="program in tecnology" :key="program">
            {{ program }}
        </li>
    </ul>
    <br>
    <ul>
        <li v-for="data in user" :key="data.email">
            Name is : {{ data }}
        </li>
    </ul> -->
    <child name="Tony Stark" :user="user"  :get-data="getData" />
</template>

<script>
    import Child from './child.vue'

    export default {
        name: 'For-loop',
        // data() {
        //     return {
        //         tecnology: ["PHP","Javascript","C++","C-Sharp"],
        //         user: [
        //             {
        //                 name: 'jack',
        //                 email: 'jack002@gmail.com',
        //                 contact: +94245555521
        //             },
        //             {
        //                 name: 'jack',
        //                 email: 'jack002@gmail.com',
        //                 contact: +94245555521
        //             },
        //             {
        //                 name: 'jack',
        //                 email: 'jack002@gmail.com',
        //                 contact: +94245555521
        //             },
        //         ],
        //     }
        // },
        data() {
            return {
                user: { name: 'Tony', email: 'tony@gmail.com'}
            }
        },  
        methods: {
            getData() {
                alert("Methods called")
            }
        },
        components: {
            Child
        }
    };
</script>

<style>
    #pages3 {
        color: rgb(211, 25, 0)
    }
</style>