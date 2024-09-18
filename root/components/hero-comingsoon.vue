<script setup>
import ContactUsForm from '../components/contact-us/contact-form-comingoon.vue'
</script>

<template>
    <div class="hero">
        <div class="d-flex flex-column justify-center align-center ga-5 hero-container">
            <div class="d-flex justify-center align-center ga-1 pa-2" data-aos="fade-up" data-aos-delay="100">
                <v-btn density="default" class="elevation-0 hero-featured">Coming Soon
                </v-btn>
            </div>
            <div class="d-flex flex-column" data-aos="fade-up" data-aos-delay="200">
                <div class="hero-title">
                    Get Notified When we Launch
                </div>
            </div>
            <ContactUsForm></ContactUsForm>
            <div class="hero-sub-title" data-aos="fade-up" data-aos-delay="300">
                Unlock cloud simplicity with QuickOps.io. Get ready to elevate your operations!
            </div>
            <div>
            </div>
            <div class="d-flex mt-n10 hero-img-container">
                <img class="hero-img" src="/images/hero.png" alt="hero" />
            </div>
        </div>
    </div>
</template>

<style scoped>
.hero {
    position: relative;
    min-height: calc(100vh - 80px);
    width: 100vw;
    display: flex;
    align-items: center;
    justify-content: center;
    background-size: cover;
    transition: 0.5s ease;
    background-position: 25% 25%;
}

.hero-featured {
    cursor: default;
    color: #FFF;
    font-family: "General Sans";
    font-size: 13px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    letter-spacing: -0.13px;
    height: 21px;
    border-radius: 4px;
    background: var(--gradiant, linear-gradient(180deg, #FC6200 0%, #D24121 100%));
    text-transform: unset !important;
}

.hero-featured-text {
    color: #3A3A3A;
    font-family: "General Sans";
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
}

/* .no-shadow .v-input__control {
  box-shadow: none !important;
} */

.hero-btn {
    width: 108px;
    height: 44px;
    border-radius: 22px;
    background: var(--Color-3, #FC6200);
    color: #FFF;
    text-align: center;
    font-family: Inter;
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;


    /* font-family: "General Sans";
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 24px;
    letter-spacing: -0.16px;
    color: #FFF;
    height: 52px;
    border-radius: 6px;
    background: var(--Color-3, #FC6200); */
    text-transform: unset !important;
    text-decoration: none;
}

.hero-btn:hover {
    color: #FFF;
}

.hero-title {
    color: #10172A;
    font-family: "General Sans Medium";
    font-size: 64px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
}

.hero-sub-title {
    color: #515151;
    font-family: Inter;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
}

.email-notify {
    background-color: #FFF;
    border: 1px solid #E0E0E0;
    border-radius: 50px;
    padding: 5px;
}

/* .v-text-field .v-field__input {
  padding: 0;
}

.hero-btn {
  margin-left: 10px; 
} */

/* .v-btn {
  white-space: nowrap; 
} */


/* Adjust size for a 1280px screen */
@media screen and (max-width: 1280px) {
    .hero-title {
        font-size: 44px;
    }

    /* .hero-btn {
        height: 42px;
    } */

    .hero-img {
        width: 400px;
        height: auto;
        margin-top: 10px;
    }

    .click {
        width: 40px;
        margin-top: 5px;
        margin-right: -15px;
    }
}

/* Further adjustments for smaller screens */
@media screen and (max-width: 768px) {
    .hero {
        min-height: calc(100vh - 20px);
    }

    .hero-container {
        width: 90%;
    }

    .hero-title {
        font-size: 40px;
        text-align: center;
    }

    .click {
        margin-top: 0;
        margin-right: 70px;
    }

    .hero-img-container {
        margin-top: -20px !important;
    }

    .email-notify {
        width: 350px !important;
    }
}

@media screen and (max-width: 480px) {}
</style>
