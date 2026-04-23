<template>
    <h1>Simple Form</h1>
    <form>
        <label for="">Username</label>&nbsp;
        <input 
            type="text" 
            name="" 
            id="" 
            placeholder="username"
            v-model="form.username">
        <br>
        <br>
        <br>
        <label for="">Password</label>&nbsp;&nbsp;
        <input 
            type="password" 
            name="" id="" 
            placeholder="password"
            v-model="form.password">
        <br>
        <br>
        <label for="">Hobbies</label>&nbsp;&nbsp;
        <input type="checkbox" placeholder="password" v-model="form.hobbies">
        <label for="">Hockey</label>&nbsp;&nbsp;
        <input type="checkbox" placeholder="passeword" v-model="form.hobbies">
        <label for="">Cricket</label>
        <input type="checkbox" placeholder="password" v-model="form.hobbies">
        <label for="">Football</label>&nbsp;&nbsp;
        <input type="checkbox" placeholder="password" v-model="form.hobbies">

        <br>
        <br>
        <label for="">Gender</label>&nbsp;&nbsp;
        <label for="">Male</label>&nbsp;&nbsp;
        <input type="radio" value="male" name="gender" v-model="form.gender">
        <label for="">Female</label>&nbsp;&nbsp;
        <input type="radio" value="female" name="gender" v-model="form.gender">
        <br>
        <br>
        <button style="display: block;" v-on:click="login">Sign Up</button>

        <ul>
            <li v-for="item in fun" v-bind:key="item">{{ item }} Not Submitted</li>
        </ul>
    </form>
</template>

<script>
    export default {
        name: 'app-form',
        data() {
            return {
                form: {
                    username: "",
                    password: "",
                    hobbies: [],
                    gender: []
                },
                fun: []
            }
        },
        methods: {
            login() {
                this.fun = [];
                for (const item in this.form) {
                    if(this.form[item] === "" || this.form[item].length === 0) this.fun.push(item);
                }
                if(this.fun.length === 0) alert('Information has been submitted');
                console.log(this.form, this.fun);
            }
        }
    } 
</script>

<style>
    h1 {
        font-weight: 700;
        color: red;
    }
</style>