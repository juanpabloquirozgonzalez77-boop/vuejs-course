<template>
    <h1>Computed Property</h1>
    <h2>{{ cashihand * balance - discount}}</h2>
    <h2>{{ getTotal }}</h2>
</template>

<script>
    export default {
        name: 'computed-property.com',
        data() {
            return {
                cashihand: 200,
                balance: 100,
                discount: 300
            }
        },
        computed: {
            getTotal() {
                return this.cashihand * this.balance - this.discount;
            }
        }
    }
</script>