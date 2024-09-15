<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';

const features = ref([
    { title: 'Cost Optimization', imgSrc: '/images/cost-optimization.png', content: 'Cut your cloud spending by up to 30% with QuickOps intelligent resource management and usage insights.' },
    { title: 'End to end Monitoring', imgSrc: '/images/end-to-end-monitoring.png', content: 'Track your resource usage, network traffic, and system health—our monitoring got your back!' },
    { title: 'Integrated CI/CD', imgSrc: '/images/integrated-ci-cd.png', content: 'Enhance efficiency and reduce downtime with CI/CD’s automated integration and deployment.' },
    { title: 'Database Management', imgSrc: '/images/database-management.png', content: 'Take charge of your database with QuickOps powerful management tools— deploy, backup, and monitor your data like a pro!' },
    { title: 'Dynamic Staging', imgSrc: '/images/dynamic-staging.png', content: 'Elevate your project management with QuickOps dynamic staging—create, organize, and monitor your stages with ease and flair!' },
    { title: 'Integrated AI', imgSrc: '/images/integrated-ai.png', content: 'Dive into instant, friendly help right from the chat window, and get all your QuickOps questions answered with a smile!' },
]);

const expandedIndex = ref(0);
const imagePath = ref('/images/cost-optimization.png');

const toggleExpand = (index, newPath) => {
    imagePath.value = newPath
    expandedIndex.value = expandedIndex.value === index ? null : index;
};

const windowWidth = ref(typeof window !== 'undefined' ? window.innerWidth : 0);
const isMobile = computed(() => windowWidth.value < 768);

// Watch for window resize using a reactive windowWidth
const handleResize = () => {
    windowWidth.value = window.innerWidth;
};

onMounted(() => {
    if (typeof window !== 'undefined') {
        windowWidth.value = window.innerWidth;
        window.addEventListener('resize', handleResize);
    }
});

onUnmounted(() => {
    if (typeof window !== 'undefined') {
        window.removeEventListener('resize', handleResize);
    }
});
</script>

<template>
    <v-container class="container">
        <div class="content-body">
            <div class="d-flex" style="width: 100%;" data-aos="fade-up" data-aos-delay="100">
                <div class="d-flex flex-column ga-5 feature-container" style="width: 100%;">
                    <div class="d-flex ga-1 align-center">
                        <div class="little-bar"></div>
                        <div class="features">Features</div>
                        <div>⚡️</div>
                    </div>
                    <div class="simplified-developer pb-5" style="width: 50%;">Simplified Developer Experience on One
                        AI-Powered Robust
                        Platform
                    </div>
                    <div class="d-flex">
                        <div class="feature-list" style="width: 50%;">
                            <div v-for="(feature, index) in features" :key="index" class="feature-item"
                                @click="toggleExpand(index, feature.imgSrc)">
                                <p
                                    :class="{ 'inactive-feature pb-7': expandedIndex != index, 'active-feature pb-7': expandedIndex === index }">
                                    {{ feature.title }}
                                </p>
                                <div v-if="expandedIndex === index" class="feature-content">
                                    <p class="pb-7">{{ feature.content }}</p>

                                    <!--FOR MOBILE-->
                                    <div v-if="isMobile" class="d-flex justify-end align-center" style="width: auto;">
                                        <img :src="imagePath" alt="" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div v-if="!isMobile" class="d-flex justify-end align-center" style="width: 50%;">
                            <img :src="imagePath" alt="" />
                        </div>
                    </div>
                </div>
            </div>

            <div class="d-flex cloud-native-environment-container" data-aos="fade-up" data-aos-delay="200">
                <div class="d-flex justify-center align-center ga-16 cloud-native-environment cloud-icon-bg">
                    <div class="d-flex cloud-native-icon-container-parent">
                        <div
                            class="d-flex flex-column d-flex justify-center align-center pa-12 ga-16 cloud-native-icon-container">
                            <div class="d-flex ga-16 horizontal-gap">
                                <div class="cloud-native-icon">
                                    <img src="/images/cloud/google-cloud.png" alt="google cloud">
                                </div>
                                <div class="cloud-native-icon">
                                    <img src="/images/cloud/aws.png" alt="aws">
                                </div>
                            </div>
                            <div class="d-flex ga-16 horizontal-gap">
                                <div class="cloud-native-icon">
                                    <img src="/images/cloud/digital-ocean.png" alt="digital ocean">
                                </div>
                                <div class="cloud-native-icon">
                                    <img src="/images/cloud/azure.png" alt="azure">
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="d-flex flex-column ga-12 cloud-native-content">
                        <div class="d-flex ga-1 align-center">
                            <div class="little-bar"></div>
                            <div class="cloud-native-env-title">
                                Cloud Native Environment
                            </div>
                            <div>⚡️</div>
                        </div>
                        <div class="compatible-with">
                            Compatible with Any Cloud-Native Environment
                        </div>
                        <div class="quick-ops">
                            QuickOps is designed to operate effortlessly in any cloud-native environment, ensuring
                            compatibility and flexibility.
                        </div>
                        <div class="d-flex ga-5 demo-talk-btn">
                            <div>
                                <v-btn density="default" href="/book-a-demo" class="elevation-0 demo-btn">
                                    <span style="margin-right: 5px;">Book a Demo</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14"
                                        fill="none">
                                        <path
                                            d="M12.6536 7.16751C12.6314 7.22118 12.5994 7.26954 12.5592 7.30979L8.47585 11.3931C8.39068 11.4783 8.27867 11.5214 8.16667 11.5214C8.05467 11.5214 7.94265 11.4789 7.85748 11.3931C7.68657 11.2222 7.68657 10.9451 7.85748 10.7742L11.1941 7.43753H1.75C1.5085 7.43753 1.3125 7.24153 1.3125 7.00003C1.3125 6.75853 1.5085 6.56253 1.75 6.56253H11.1936L7.85691 3.22588C7.686 3.05497 7.686 2.77786 7.85691 2.60695C8.02783 2.43603 8.30493 2.43603 8.47585 2.60695L12.5592 6.69028C12.5994 6.73053 12.6314 6.77889 12.6536 6.83255C12.6979 6.93989 12.6979 7.06018 12.6536 7.16751Z"
                                            fill="white" />
                                    </svg>
                                </v-btn>
                            </div>
                            <div>
                                <v-btn density="default" class="elevation-0 talk-to-expert-btn">
                                    <span style="margin-right: 5px;">Talk to an Expert</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="14" viewBox="0 0 15 14"
                                        fill="none">
                                        <path
                                            d="M13.1536 7.16751C13.1314 7.22118 13.0994 7.26954 13.0592 7.30979L8.97585 11.3931C8.89068 11.4783 8.77867 11.5214 8.66667 11.5214C8.55467 11.5214 8.44265 11.4789 8.35748 11.3931C8.18657 11.2222 8.18657 10.9451 8.35748 10.7742L11.6941 7.43753H2.25C2.0085 7.43753 1.8125 7.24153 1.8125 7.00003C1.8125 6.75853 2.0085 6.56253 2.25 6.56253H11.6936L8.35691 3.22588C8.186 3.05497 8.186 2.77786 8.35691 2.60695C8.52783 2.43603 8.80493 2.43603 8.97585 2.60695L13.0592 6.69028C13.0994 6.73053 13.1314 6.77889 13.1536 6.83255C13.1979 6.93989 13.1979 7.06018 13.1536 7.16751Z"
                                            fill="black" />
                                    </svg>
                                </v-btn>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </v-container>
</template>

<style scoped>
.container {
    display: flex;
    justify-content: center;
    background: linear-gradient(180deg, #FFF 0%, #EDF2F6 100%);
}

.content-body {
    display: flex;
    flex-direction: column;
    /* align-items: center; */
    width: 80%;
    gap: 100px;
    padding: 50px 0 100px 0;
}

.about-left-content {
    color: #000;
    font-family: Tobias;
    font-size: 80px;
    font-style: normal;
    font-weight: 600;
    line-height: 100%;

    /* flex-direction: column;
    flex: 1; */
}

.about-left-content-title {
    color: #000;
    font-family: Inter;
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: normal;
    text-transform: uppercase;
}

.about-right-content {
    color: #000;
    font-family: Inter;
    font-size: 20px;
    font-style: normal;
    font-weight: 400;
    line-height: 155%;
    flex: 1;
}

.little-bar {
    width: 10px;
    height: 16px;
    border-radius: 1px;
    background: var(--gradiant, linear-gradient(180deg, #FC6200 0%, #D24121 100%));
}

.features {
    color: var(--Black, #000);
    font-family: "General Sans";
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
}

.simplified-developer {
    color: #000009;
    font-family: "General Sans";
    font-size: 36px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
}

.feature-item {
    color: var(--Black, #000);
    font-family: "General Sans";
    font-size: 30px;
    font-style: normal;
    font-weight: 400;
    line-height: 32px;
    border-bottom: 1px solid #D0D0D0;
    cursor: pointer;
    flex: 1 1 auto;
}

.inactive-feature:hover {
    background: linear-gradient(90deg, #000 0.75%, #FC6200 27.7%);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.active-feature {
    font-family: "General Sans";
    font-size: 30px;
    font-style: normal;
    font-weight: 400;
    line-height: 32px;
    background: linear-gradient(90deg, #000 0.75%, #FC6200 27.7%);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.feature-content {
    color: var(--Black, #000);
    font-family: "General Sans";
    font-size: 22px;
    font-style: normal;
    font-weight: 400;
    line-height: 40px;
    border-bottom: 1px solid #000;
}

.cloud-native-environment {
    /* height: 550px; */
    border-radius: 15px;
    border: 2px solid #EAEDF0;
    background: #FFF;
}

.cloud-native-icon-container {
    border-radius: 10px;
    border: 1px solid #DFE3EE;
    box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.25);
}

.cloud-icon-bg {
    background: url('/images/feature-inner-bg.png');
    background-size: auto;
    background-position: -30% 50%;
    background-repeat: no-repeat;
    /* box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.25); */
    padding: 5rem 5rem 5rem 5rem;
}

.cloud-native-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 105px;
    height: 96px;
    border-radius: 8px;
    border: 1px solid #ECEFF3;
    background: #FFF;
}

.cloud-native-env-title {
    color: var(--Black, #000);
    font-family: "General Sans";
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
}

.compatible-with {
    color: #000009;
    font-family: "General Sans";
    font-size: 36px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
}

.quick-ops {
    color: #3F3E3E;
    font-family: Inter;
    font-size: 24px;
    font-style: normal;
    font-weight: 400;
    line-height: 35px;
}

.demo-btn {
    width: 197px;
    height: 52px;
    color: #FFF;
    border-radius: 6px;
    background: var(--Color-3, #FC6200);
    text-transform: unset !important;
    font-family: "General Sans";
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 24px;
    letter-spacing: -0.16px;
    text-decoration: none;
}

.demo-btn:hover {
    color: #FFF;
}

.talk-to-expert-btn {
    width: 197px;
    height: 52px;
    color: #000;
    border-radius: 6px;
    border: 1px solid #DCE4ED;
    background: #FFF;
    text-transform: unset !important;
    font-family: "General Sans";
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 24px;
    letter-spacing: -0.16px;
}

.cloud-native-environment-container {
    background-color: #FFF;
    border-radius: 15px;
}

/* Adjust size for a 1280px screen */
@media screen and (max-width: 1280px) {
    .content-body {
        padding: 0 0 100px 0;
    }

    .cloud-native-icon-container .horizontal-gap {
        gap: 30px !important;
    }

    .cloud-native-content {
        gap: 15px !important;
    }

    .compatible-with {
        font-size: 34px;
    }

    .cloud-icon-bg {
        background-position: -200% 50%;
    }
}

/* Further adjustments for smaller screens */
@media screen and (max-width: 768px) {
    .content-body {
        width: 90%;
        padding: 0 0 100px 0;
    }

    .cloud-native-environment {
        flex-direction: column;
        height: 100%;
        padding: 40px 0 40px 0 !important;
        gap: 64px;
    }

    .demo-talk-btn {
        flex-direction: column;
        align-items: center;
    }

    .demo-talk-btn button {
        width: 197px;
    }

    .cloud-native-content {
        width: 90% !important;
        gap: 35px !important;
    }

    .cloud-native-icon-container {
        width: 90% !important;
    }

    .cloud-native-icon-container-parent {
        width: 100%;
        justify-content: center;
    }

    .cloud-native-icon-container svg {
        width: 80px;
        height: 80px;
    }

    .cloud-native-icon-container .cloud-native-icon {
        width: 80px;
        height: 80px;
    }

    .cloud-native-icon-container .horizontal-gap {
        gap: 50px !important;
    }

    .feature-container {
        width: 100% !important;
    }

    .simplified-developer {
        width: 100% !important;
    }

    .feature-list {
        width: 100% !important;
    }

    .cloud-icon-bg {
        background-position: 50% -100% !important
    }

    .feature-content {
        display: flex;
        flex-direction: column;
        align-items: center;
    }
}

@media screen and (max-width: 480px) {
    .cloud-native-environment {
        flex-direction: column;
        height: 100%;
        /* padding: 0 32px 0 32px !important; */
    }

    /* .cloud-native-icon-container {
        width: 100% !important;
    } */
}
</style>