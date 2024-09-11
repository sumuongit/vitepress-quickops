<script setup>

</script>

<template>
    <div class="outer-container">
        <div class="inner-container">
            <div class="d-flex flex-column ga-2">
                <span class="contact-info-title">Contact Information</span>
                <span class="contact-info-subtitle">Say something to start a live chat!</span>
            </div>
            <div class="d-flex flex-column align-start ga-12 contact-info-text">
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

        <div>
            FORM
        </div>
    </div>
</template>

<style scoped>
.outer-container {
    display: flex;   
    border-radius: 10px;
    border: 2px solid #CBDBE1;
    background: #FFF;
}

.inner-container {
    /* position: relative;
    width: 100%;
    margin: auto;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 30px; */

    display: flex;
    flex-direction: column;
    gap: 100px;
    border-radius: 10px;
    border: 1px solid #DFE3EE;
    background: rgba(255, 255, 255, 0.60);
    box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.25);

    margin: 10px;
    padding: 40px;
}

.contact-info-title {
    color: var(--Black, #000);
    font-family: "General Sans Medium";
    font-size: 28px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
}

.contact-info-subtitle {
    color: var(--Black, #000);
    font-family: "General Sans";
    font-size: 20px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
}

.contact-info-text {
    color: var(--Black, #000);
    font-family: "General Sans";
    font-size: 20px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
}
</style>