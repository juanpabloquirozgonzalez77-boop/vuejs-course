<template>
  <!-- <img alt="Vue logo" src="./assets/logo.png"> -->
  <!-- <h1>App.vue</h1> -->
  <RouterLink to="/">Home</RouterLink>
  <RouterLink to="/login">Login</RouterLink> <br>
  <RouterLink to="/signup">SignUp</RouterLink> <br>
  <RouterView></RouterView>
</template>

<script>
  export default {
    name: 'App',
    components: {}
  }
</script>
