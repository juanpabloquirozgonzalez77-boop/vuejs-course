<template>
    <h1>Main {{ childUser }}</h1>
    <Teacher name="Bruce" :getUser="getUserName" />
    <Student name="Jackson" />
</template>

<script>
    import Teacher from './teacher.vue'
    import Student from './student.vue'

    export default {
        name: 'school-main-com',
        methods: {
            getUserName(name) {
                this.childUser = name
            },
        },
        data() {
            return {
                childUser: ""
            }
        },  
        components: { Teacher,Student}
    }
</script>