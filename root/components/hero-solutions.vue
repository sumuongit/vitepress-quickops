<script setup>
import { ref } from 'vue';
</script>

<template>
    <div class="hero">
        <div class="d-flex flex-column justify-center align-center ga-5 hero-container">
            <div class="d-flex justify-center align-center ga-1 pa-2" data-aos="fade-up" data-aos-delay="100">
                <v-btn density="default" class="elevation-0 hero-featured">Solutions
                </v-btn>
            </div>
            <div class="d-flex flex-column" data-aos="fade-up" data-aos-delay="200">
                <div class="hero-title">
                    Simplified Deployment and Scaling for any Cloud Environment
                </div>
            </div>
            <div class="hero-sub-title" data-aos="fade-up" data-aos-delay="300">
                Find new efficiencies and cut your cloud bill with all QuickOps plans.
            </div>
            <div>

            </div>
            <!-- <div class="d-flex" style="margin-top: -100px;">

            </div> -->
        </div>
    </div>
</template>

<style scoped>
.hero {
    position: relative;
    min-height: 350px;
    display: flex;
    align-items: center;
    justify-content: center;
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

.hero-title {
    color: #1F2937;
    text-align: center;
    font-family: "General Sans";
    font-size: 36px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
}

.hero-sub-title {
    color: #3F3E3E;
    text-align: center;
    font-family: Inter;
    font-size: 18px;
    font-style: normal;
    font-weight: 400;
    line-height: 30px;
}

/* Adjust size for a 1280px screen */
@media screen and (max-width: 1280px) {}

/* Further adjustments for smaller screens */
@media screen and (max-width: 768px) {
    .hero {
        padding: 20px;
    }
}

@media screen and (max-width: 480px) {}
</style>
