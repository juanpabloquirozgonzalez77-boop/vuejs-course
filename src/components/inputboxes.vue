<template>
    <h1 id="pages">How to add Two ways binding in multiple input boxes</h1>
    <form action="">
        <label for="Cricket">Cricket</label>
        &nbsp;
        <input type="checkbox" value="cricket" v-model="sports" id="">
        <br>
        <label for="Cricket">Football</label>
        &nbsp;
        <input type="checkbox" value="football" v-model="sports" id="Cricket">
        <br>
        <label for="Cricket">Hockey</label>
        &nbsp;
        <input type="checkbox" value="hockey" v-model="sports" id="Cricket">
        <br>
        <label for="name">Player Name</label>
        &nbsp; &nbsp;
        <label for="">Smith</label>
        &nbsp;
        <input type="radio" value="Smith" name="player" v-model="player" id="name">
        <label for="">Finch</label>
        &nbsp;  
        <input type="radio" value="Finch" name="player" v-model="player" id="name2">
    </form>
    <h3>Selected sports {{ sports }}</h3>
    <h3>Selected player {{ player }}</h3>
</template>

<script>
    export default {
        name: 'input-boxes',
        data() {
            return {
                sports: [],
                player: [],
            }
        }   
    }
</script>

<style scoped>
    #pages {
        color: rgb(20, 165, 58);
    }
</style>