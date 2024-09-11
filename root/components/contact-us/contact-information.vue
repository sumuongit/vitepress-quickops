<script setup>

</script>

<template>
    <v-container>
    <div class="content-body">
        <div class="d-flex flex-column ga-2">
            <span>Contact Information</span>
            <span>Say something to start a live chat!</span>
        </div>

        <div class="d-flex flex-column align-start ga-12">
            <div class="d-flex ga-6 align-center">
                <v-img src="/images/contact-us/phone-call.png" width="24px" height="24px"></v-img>
                <span>+1012 3456 789</span>
            </div>

            <div class="d-flex ga-6 align-center">
                <v-img src="/images/contact-us/whatsapp.png" width="24px" height="24px"></v-img>
                <span>+1012 3456 789</span>
            </div>

            <div class="d-flex ga-6 align-center">
                <v-img src="/images/contact-us/envelope.png" width="24px" height="24px"></v-img>
                <span>demo@gmail.com</span>
            </div>

            <div class="d-flex ga-6 align-center">
                <v-img src="/images/contact-us/location-pin.png" width="24px" height="24px"></v-img>
                <span>Anwar Group of Industries, Baitul Hossain Building, 27 Dilkusha, Dhaka 1000</span>
            </div>
        </div>
    </div>
    </v-container>
</template>

<style scoped>
/* .container {
    display: flex;
    justify-content: flex-start;
    gap: 110px;
    background: linear-gradient(180deg, #FFF 0%, #EDF2F6 100%);
} */

.content-body {
    display: flex;
    flex-direction: column;
    width: 80%;
    gap: 110px;
    /* padding: 50px 0 100px 0; */

    border-radius: 10px;
    border: 1px solid #DFE3EE;
    background: rgba(255, 255, 255, 0.60);
    box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.25);
}
</style>