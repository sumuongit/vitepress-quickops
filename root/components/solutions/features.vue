<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';

</script>

<template>
    <div class="d-flex flex-column">
        <div class="container">
            <div class="content-body">
                <div class="d-flex flex-column justify-center align-center ga-5" data-aos="fade-up"
                    data-aos-delay="100">                   
                        <v-btn density="default" class="elevation-0 meet-quickOps-btn">DevOps Features</v-btn>
                                      <div class="d-flex flex-column" data-aos="fade-up" data-aos-delay="200">
                        <div class="transforming-cloud">
                            Transformative Features for Modern Cloud Environments
                        </div>
                    </div>
                    <div class="hero-sub-title" data-aos="fade-up" data-aos-delay="300">
                        QuickOps offers a comprehensive suite of tools designed to streamline your cloud operations.
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.container {
    display: flex;
    justify-content: center;
}

.content-body {
    display: flex;
    flex-direction: column;
    width: 80%;
    gap: 50px;
    padding: 50px 0 100px 0;
}

.meet-quickOps-btn {
    height: 21px;
    color: #FFF;
    font-family: "General Sans";
    font-size: 13px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    letter-spacing: -0.13px;
    border-radius: 4px;
    background: var(--gradiant, linear-gradient(180deg, #FC6200 0%, #D24121 100%));
    text-transform: unset !important;
}

.transforming-cloud {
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
    .content-body {
        width: 90%;
    }

    .transforming-cloud {
        font-size: 26px;
    }
}

@media screen and (max-width: 480px) {}
</style>