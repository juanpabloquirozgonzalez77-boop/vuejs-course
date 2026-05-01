<template>
    <h3>Sign Up</h3>
    <div id="box-form">
        <form action="">
            <h1>Sign Up</h1>
            <p>Please fill in this form to create an account </p>
            <div class="box-form-input">
                <label class="label" for="email">Email</label> <br>
                <input class="input" type="email" placeholder="Enter Email">
            </div>    
            <div class="box-form-input">
                <label class="label" for="password">Password</label> <br>
                <input class="input" type="password" placeholder="Password">
            </div>
            <div class="box-form-input">
                <label class="label" for="password">Repeat password</label> <br>
                <input class="input" type="password" placeholder="Repeat password">
            </div>
            <input class="input" type="checkbox">
            <label for="checkbox" class=".label">Remember me</label>
            <p class="p-footer">By creating an account you agree to our <b>Terms & Service</b></p>
            <div class="buttons">
                <button>Cancel</button>
                <button>Sign Up</button>
            </div>
        </form>
    </div>
</template>

<script>
    export default {
        name: 'signup-comp'
    }
</script>

<style>
    #box-form {
        padding: 10px;
        width: 600px;
        border: 1px solid black;
    }

    #box-form form p {
        color: #7C7C7C;
    }

    #box-form form .box-form-input .input::placeholder  {
        color: #A3A3A3;
    }

    #box-form form .box-form-input {
        margin-top: 20px;
    }

    #box-form .box-form-input .input {
        margin-top: 5px;
        margin-right: 10px;
        width: 98%;
        height: 35px;
        padding-left: 5px;
        background-color: #F1F1F1;
        border: none;
    }

    #box-form .box-form-input .input:focus  {
        outline: none;
        background: #dbd8d8;    
    }

    #box-form form .box-form-input .label {
        color: #474646  
    }

    #box-form form .input[type="checkbox"] {
        margin-top: 10px;
    }

    #box-form form .label[for="checkbox"] {
        font-size: 10px;
    }

    #box-form form .p-footer{
        font-size: 14px;
    }

    #box-form form .p-footer b {
        color: #90B0C8;
    }

    #box-form form .buttons button {
        width: 50%;
        height: 35px;
        border: none;
        color: white;
    }

    #box-form form .buttons button:first-child {
        background-color: #F6584F;
    }   

    #box-form form .buttons button:last-child {
        background-color: #1EAF7C;
    }
</style>