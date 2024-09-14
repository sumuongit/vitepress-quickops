<script setup>
import ContactForm from '../contact-us/contact-form.vue'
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
        <div class="d-flex" style="width: 100%">
            <ContactForm></ContactForm>
        </div>
    </div>
</template>

<style scoped>
.outer-container {
    display: flex;
    flex: 1 1;
    border-radius: 10px;
    border: 2px solid #CBDBE1;
    background: #FFF;
}

.inner-container {
    display: flex;
    flex-direction: column;
    gap: 100px;
    border-radius: 10px;
    border: 1px solid #DFE3EE;
    margin: 10px;
    padding: 40px;
    background: url('/images/contact-us/contact-info-bg.png') no-repeat;
    background-size: cover;
    background-position: 50% 50%;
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

/* Adjust size for a 1280px screen */
@media screen and (max-width: 1280px) {
   
}

/* Further adjustments for smaller screens */
@media screen and (max-width: 768px) {
    .outer-container {
        flex-direction: column;
    }
}

@media screen and (max-width: 480px) {}
</style>