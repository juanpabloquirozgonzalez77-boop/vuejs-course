### Lifecycle Methods

* beforeCreate
* created
* beforeMount
* mounted
* beforeUpdate
* Updated
* beforeUnmount
* unmounted

### beforeCreate

Called when the instance is initilized

beforeCreate() { 
    console.log("beforeCreate")
}

### Created

Called after the instance has finished processing
all state related options   

create() {
    console.log("created")
}

### Mounted

Called after the component has been mounted

mounted() {
    console.log("mounted")
}

### beforeUpdate 

Call right before the component is to be updated its DOM tree due  to a reactive 
state change

beforeUpdate() {
    console.log("beforeUpdate")
}

### Updated 

Called after the component has updated its DOM 
tree due to reactive state change

updated() {
    console.log("update")
}

### BeforeUnmount

Called right before a component instance is to be  
unmounted  

beforeUnmount() {
    console.log("beforeUnmount")
}

### Unmounted

Called after the component has been unmounted 

unmounted() {
    console.log("unmounted")
}