<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';

// Default to the first icon being active
const activeIcon = ref(1);

// Reactive property to hold the image path
const imagePath = ref('/images/solutions/add-infrastructure.png');

// Function to update the image based on the clicked icon
const updateImage = (newPath, iconNumber) => {
    activeIcon.value = iconNumber;
    imagePath.value = newPath;
};

const fullTextMulticluster = 'Effortlessly integrate and set up your cluster with just a few clicks, streamlining your infrastructure onboarding process.';
const shortTextMulticluster = 'Effortlessly integrate and set up your cluster with just a few';

const fullTextOneclick = 'Seamlessly integrate your dockerized apps with a single, intuitive connection process.';
const shortTextOneclick = 'Seamlessly integrate your dockerized apps with';

const fullTextApplication = 'Instantly launch your app with one click and gain real-time insights into performance, costs, and health from a comprehensive dashboard.';
const shortTextApplication = 'Instantly launch your app with one click and gain real-time insights';

const isExpandedMulticluster = ref(false);
const isExpandedOneclick = ref(false);
const isExpandedApplication = ref(false);

const toggleTextMulticluster = () => {
    isExpandedMulticluster.value = !isExpandedMulticluster.value;
};
const toggleTextOneclick = () => {
    isExpandedOneclick.value = !isExpandedOneclick.value;
};
const toggleTextApplication = () => {
    isExpandedApplication.value = !isExpandedApplication.value;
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
    <div class="d-flex flex-column">
        <div class="container">
            <div class="content-body">
                <div class="d-flex ga-16 oneClick-app-multiCluster" data-aos="fade-up" data-aos-delay="300">
                    <div class="feature-container" @click="updateImage('/images/solutions/add-infrastructure.png', 1)">
                        <div class="d-flex justify-center align-start ga-5">
                            <div class="outer-circle">
                                <div class="inner-circle" :class="{ 'active-icon': activeIcon === 1 }">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" viewBox="0 0 42 42"
                                        fill="none">
                                        <g clip-path="url(#clip0_5935_3559)">
                                            <path
                                                d="M3.60352 12.093V29.1811L20.6916 37.7246L37.7787 29.1811V12.093L20.6916 3.54944L3.60352 12.093Z"
                                                stroke="black" stroke-miterlimit="10" stroke-linecap="round"
                                                stroke-linejoin="round" />
                                            <path
                                                d="M20.4182 31.3943L11.3002 27.4869C10.7413 27.2472 10.7413 26.4545 11.3002 26.2148L20.4182 22.3074C20.5919 22.2327 20.7888 22.2327 20.9635 22.3074L30.0815 26.2148C30.6404 26.4545 30.6404 27.2472 30.0815 27.4869L20.9635 31.3943C20.7888 31.469 20.5919 31.469 20.4182 31.3943Z"
                                                fill="white" stroke="black" stroke-miterlimit="10"
                                                stroke-linecap="round" stroke-linejoin="round" />
                                            <path
                                                d="M20.4182 25.1804L11.3002 21.273C10.7413 21.0333 10.7413 20.2406 11.3002 20.0009L20.4182 16.0935C20.5919 16.0188 20.7888 16.0188 20.9635 16.0935L30.0815 20.0009C30.6404 20.2406 30.6404 21.0333 30.0815 21.273L20.9635 25.1804C20.7888 25.2551 20.5919 25.2551 20.4182 25.1804Z"
                                                fill="white" stroke="black" stroke-miterlimit="10"
                                                stroke-linecap="round" stroke-linejoin="round" />
                                            <path
                                                d="M20.4182 18.9666L11.3002 15.0591C10.7413 14.8195 10.7413 14.0267 11.3002 13.7871L20.4182 9.87964C20.5919 9.80493 20.7888 9.80493 20.9635 9.87964L30.0815 13.7871C30.6404 14.0267 30.6404 14.8195 30.0815 15.0591L20.9635 18.9666C20.7888 19.0413 20.5919 19.0413 20.4182 18.9666Z"
                                                fill="white" stroke="#FC6200" stroke-miterlimit="10"
                                                stroke-linecap="round" stroke-linejoin="round" />
                                            <path
                                                d="M37.7768 15.1988C39.4927 15.1988 40.8838 13.8078 40.8838 12.0919C40.8838 10.376 39.4927 8.98499 37.7768 8.98499C36.0609 8.98499 34.6699 10.376 34.6699 12.0919C34.6699 13.8078 36.0609 15.1988 37.7768 15.1988Z"
                                                fill="white" stroke="#FC6200" stroke-miterlimit="10"
                                                stroke-linecap="round" stroke-linejoin="round" />
                                            <path
                                                d="M3.5913 15.1988C5.3072 15.1988 6.69822 13.8078 6.69822 12.0919C6.69822 10.376 5.3072 8.98499 3.5913 8.98499C1.87539 8.98499 0.484375 10.376 0.484375 12.0919C0.484375 13.8078 1.87539 15.1988 3.5913 15.1988Z"
                                                fill="white" stroke="#FC6200" stroke-miterlimit="10"
                                                stroke-linecap="round" stroke-linejoin="round" />
                                            <path
                                                d="M37.7768 32.3072C39.4927 32.3072 40.8838 30.9162 40.8838 29.2003C40.8838 27.4844 39.4927 26.0934 37.7768 26.0934C36.0609 26.0934 34.6699 27.4844 34.6699 29.2003C34.6699 30.9162 36.0609 32.3072 37.7768 32.3072Z"
                                                fill="white" stroke="#FC6200" stroke-miterlimit="10"
                                                stroke-linecap="round" stroke-linejoin="round" />
                                            <path
                                                d="M3.5913 32.3073C5.3072 32.3073 6.69822 30.9163 6.69822 29.2004C6.69822 27.4845 5.3072 26.0934 3.5913 26.0934C1.87539 26.0934 0.484375 27.4845 0.484375 29.2004C0.484375 30.9163 1.87539 32.3073 3.5913 32.3073Z"
                                                fill="white" stroke="#FC6200" stroke-miterlimit="10"
                                                stroke-linecap="round" stroke-linejoin="round" />
                                            <path
                                                d="M20.7026 40.813C22.4185 40.813 23.8095 39.4219 23.8095 37.706C23.8095 35.9901 22.4185 34.5991 20.7026 34.5991C18.9867 34.5991 17.5957 35.9901 17.5957 37.706C17.5957 39.4219 18.9867 40.813 20.7026 40.813Z"
                                                fill="white" stroke="#FC6200" stroke-miterlimit="10"
                                                stroke-linecap="round" stroke-linejoin="round" />
                                            <path
                                                d="M20.7026 6.69895C22.4185 6.69895 23.8095 5.30794 23.8095 3.59203C23.8095 1.87612 22.4185 0.485107 20.7026 0.485107C18.9867 0.485107 17.5957 1.87612 17.5957 3.59203C17.5957 5.30794 18.9867 6.69895 20.7026 6.69895Z"
                                                fill="white" stroke="#FC6200" stroke-miterlimit="10"
                                                stroke-linecap="round" stroke-linejoin="round" />
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_5935_3559">
                                                <rect width="41.37" height="41.2982" fill="white" />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </div>
                            </div>
                            <div class="d-flex flex-column ga-2">
                                <div class="number">01</div>
                                <div class="title"
                                    :class="activeIcon === 1 ? 'active-icon-title' : 'inactive-icon-title'">
                                    Add Infrastructure</div>
                                <div class="description">
                                    {{ isExpandedMulticluster ? fullTextMulticluster : shortTextMulticluster }}
                                    <span @click.prevent="toggleTextMulticluster" class="more">
                                        {{ isExpandedMulticluster ? 'less' : 'more' }}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!--FOR MOBILE-->
                    <div v-if="activeIcon === 1 && isMobile" class="d-flex justify-center" data-aos="fade-up"
                        data-aos-delay="400">
                        <div class="multi-cluster-image-outer-border">
                            <img :src="imagePath" alt="multi-cluster-management"
                                class="multi-cluster-image-inner-border" />
                        </div>
                    </div>

                    <div class="feature-container" @click="updateImage('/images/solutions/add-infrastructure2.png', 2)">
                        <div class="d-flex justify-center align-start ga-5">
                            <div class="outer-circle">
                                <div class="inner-circle" :class="{ 'active-icon': activeIcon === 2 }">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="41" height="41" viewBox="0 0 41 41"
                                        fill="none">
                                        <g clip-path="url(#clip0_5941_1283)">
                                            <path
                                                d="M13.8401 15.5035C13.8401 17.3395 15.3337 18.8331 17.1698 18.8331V19.6603C17.1698 21.9624 15.3046 23.8276 13.0025 23.8276H12.1753C12.1753 25.6637 10.6817 27.1572 8.84562 27.1572C7.00954 27.1572 5.51596 25.6637 5.51596 23.8276H4.68874C2.38663 23.8276 0.521484 21.9624 0.521484 19.6603V11.3352C0.521484 9.04239 2.38663 7.17725 4.68874 7.17725H13.0046C15.3067 7.17725 17.1718 9.04239 17.1718 11.3352V12.1728C15.3347 12.1728 13.8401 13.6663 13.8401 15.5035Z"
                                                fill="white" stroke="black" stroke-miterlimit="10"
                                                stroke-linecap="round" stroke-linejoin="round" />
                                            <path
                                                d="M20.5007 32.1528C20.5007 30.3167 19.0071 28.8232 17.171 28.8232V27.9959C17.171 25.6938 19.0362 23.8287 21.3383 23.8287H22.1655C22.1655 21.9926 23.6591 20.499 25.4952 20.499C27.3312 20.499 28.8248 21.9926 28.8248 23.8287H29.652C31.9541 23.8287 33.8193 25.6938 33.8193 27.9959V36.3211C33.8193 38.6139 31.9541 40.479 29.652 40.479H21.3362C19.0341 40.479 17.1689 38.6139 17.1689 36.3211V35.4835C19.0071 35.4835 20.5007 33.9889 20.5007 32.1528Z"
                                                fill="white" stroke="black" stroke-miterlimit="10"
                                                stroke-linecap="round" stroke-linejoin="round" />
                                            <path
                                                d="M8.84477 27.1583C10.6809 27.1583 12.1744 25.6647 12.1744 23.8286H13.0016C15.3038 23.8286 17.1689 25.6938 17.1689 27.9959V28.8231C19.005 28.8231 20.4986 30.3167 20.4986 32.1527C20.4986 33.9888 19.005 35.4824 17.1689 35.4824V36.3096C17.1689 38.6117 15.3038 40.4769 13.0016 40.4769H4.67647C2.3837 40.4769 0.518555 38.6117 0.518555 36.3096V27.9938C0.518555 25.6917 2.3837 23.8265 4.67647 23.8265H5.51407C5.51407 25.6637 7.00868 27.1583 8.84477 27.1583Z"
                                                fill="white" stroke="#FC6200" stroke-miterlimit="10"
                                                stroke-linecap="round" stroke-linejoin="round" />
                                            <path
                                                d="M32.1548 13.8375C30.3187 13.8375 28.8251 15.3311 28.8251 17.1672H27.9979C25.6958 17.1672 23.8306 15.302 23.8306 12.9999V12.1727C21.9945 12.1727 20.501 10.6791 20.501 8.84306C20.501 7.00697 21.9945 5.5134 23.8306 5.5134V4.68618C23.8306 2.38407 25.6958 0.518921 27.9979 0.518921H36.3231C38.6158 0.518921 40.481 2.38407 40.481 4.68618V13.002C40.481 15.3041 38.6158 17.1693 36.3231 17.1693H35.4855C35.4855 15.3321 33.9909 13.8375 32.1548 13.8375Z"
                                                fill="white" stroke="#FC6200" stroke-miterlimit="10"
                                                stroke-linecap="round" stroke-linejoin="round" />
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_5941_1283">
                                                <rect width="41" height="40.9979" fill="white" />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </div>
                            </div>
                            <div class="d-flex flex-column ga-2">
                                <div class="number">02</div>
                                <div class="title"
                                    :class="activeIcon === 2 ? 'active-icon-title' : 'inactive-icon-title'">
                                    Link Application</div>
                                <div class="description">
                                    {{ isExpandedOneclick ? fullTextOneclick : shortTextOneclick }}
                                    <span @click.prevent="toggleTextOneclick" class="more">
                                        {{ isExpandedOneclick ? 'less' : 'more' }}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!--FOR MOBILE-->
                    <div v-if="activeIcon === 2 && isMobile" class="d-flex justify-center" data-aos="fade-up"
                        data-aos-delay="400">
                        <div class="multi-cluster-image-outer-border">
                            <img :src="imagePath" alt="multi-cluster-management"
                                class="multi-cluster-image-inner-border" />
                        </div>
                    </div>

                    <div class="feature-container" @click="updateImage('/images/solutions/add-infrastructure3.png', 3)">
                        <div class="d-flex justify-center align-start ga-5">
                            <div class="outer-circle">
                                <div class="inner-circle" :class="{ 'active-icon': activeIcon === 3 }">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="39" height="40" viewBox="0 0 39 40"
                                        fill="none">
                                        <g clip-path="url(#clip0_5935_3622)">
                                            <path
                                                d="M6.78169 28.6484H3.60293C1.913 28.6484 0.542953 30.0241 0.542953 31.721V36.3821C0.542953 38.079 1.913 39.4547 3.60293 39.4547H6.78169C8.47162 39.4547 9.84167 38.079 9.84167 36.3821V31.721C9.84167 30.0241 8.47162 28.6484 6.78169 28.6484Z"
                                                fill="white" stroke="black" stroke-width="0.96" stroke-miterlimit="10"
                                                stroke-linecap="round" stroke-linejoin="round" />
                                            <path
                                                d="M20.0551 23.0131H16.8764C15.1865 23.0131 13.8164 24.3888 13.8164 26.0857V36.3821C13.8164 38.079 15.1865 39.4547 16.8764 39.4547H20.0551C21.7451 39.4547 23.1151 38.079 23.1151 36.3821V26.0857C23.1151 24.3888 21.7452 23.0131 20.0551 23.0131Z"
                                                fill="white" stroke="black" stroke-width="0.96" stroke-miterlimit="10"
                                                stroke-linecap="round" stroke-linejoin="round" />
                                            <path
                                                d="M33.3287 17.2719H30.1498C28.4599 17.2719 27.0899 18.6475 27.0899 20.3444V36.3822C27.0899 38.0791 28.4599 39.4548 30.1498 39.4548H33.3286C35.0185 39.4548 36.3886 38.0791 36.3886 36.3822V20.3444C36.3887 18.6474 35.0186 17.2719 33.3287 17.2719Z"
                                                fill="white" stroke="black" stroke-width="0.96" stroke-miterlimit="10"
                                                stroke-linecap="round" stroke-linejoin="round" />
                                            <path
                                                d="M27.8057 7.60889L15.3086 17.1095C15.0621 17.2814 14.7257 17.2361 14.533 17.0051L12.8851 15.272C12.6926 15.0412 12.3567 14.9957 12.1102 15.1671L5.42578 19.8064"
                                                stroke="#E34E14" stroke-width="0.96" stroke-miterlimit="10"
                                                stroke-linecap="round" stroke-linejoin="round" />
                                            <path
                                                d="M32.5363 1.27102L33.1373 3.12841C33.3374 3.74686 33.9114 4.16552 34.5589 4.16552H36.5038C37.5169 4.16552 37.9381 5.46716 37.1185 6.06516L35.545 7.21313C35.021 7.59533 34.8018 8.27284 35.0019 8.89129L35.6029 10.7487C35.916 11.7162 34.8132 12.5207 33.9936 11.9227L32.42 10.7747C31.8961 10.3925 31.1866 10.3925 30.6628 10.7747L29.0893 11.9227C28.2698 12.5205 27.167 11.716 27.48 10.7487L28.081 8.89129C28.2811 8.27284 28.0618 7.59533 27.5379 7.21313L25.9644 6.06516C25.1447 5.46727 25.566 4.16552 26.579 4.16552H28.5239C29.1715 4.16552 29.7454 3.74675 29.9455 3.12841L30.5465 1.27102C30.8602 0.303539 32.2232 0.303539 32.5363 1.27102Z"
                                                stroke="#FC6200" stroke-width="0.96" stroke-miterlimit="10"
                                                stroke-linecap="round" stroke-linejoin="round" />
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_5935_3622">
                                                <rect width="38.0952" height="40" fill="white" />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </div>
                            </div>
                            <div class="d-flex flex-column ga-2">
                                <div class="number">03</div>
                                <div class="title"
                                    :class="activeIcon === 3 ? 'active-icon-title' : 'inactive-icon-title'">
                                    Deploy and Monitor</div>
                                <div class="description">
                                    {{ isExpandedApplication ? fullTextApplication : shortTextApplication }}
                                    <span @click.prevent="toggleTextApplication" class="more">
                                        {{ isExpandedApplication ? 'less' : 'more' }}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!--FOR MOBILE-->
                    <div v-if="activeIcon === 3 && isMobile" class="d-flex justify-center" data-aos="fade-up"
                        data-aos-delay="400">
                        <div class="multi-cluster-image-outer-border">
                            <img :src="imagePath" alt="multi-cluster-management"
                                class="multi-cluster-image-inner-border" />
                        </div>
                    </div>

                </div>
                <div v-if="!isMobile" class="d-flex justify-center" data-aos="fade-up" data-aos-delay="400">
                    <div class="multi-cluster-image-outer-border">
                        <img :src="imagePath" alt="multi-cluster-management" class="multi-cluster-image-inner-border" />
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
    padding: 0 0 100px 0;
}

.outer-circle {
    border-radius: 100%;
    background-color: #F3F8FC;
    padding: 10px;
    cursor: pointer;
}

.inner-circle {
    border-radius: 100%;
    background-color: white;
    padding: 25px;
}

.inner-circle:hover svg path {
    /* cursor: pointer; */
    fill: #FC6200;
    stroke: #FFF;
    transition: all 0.5s ease;
}

.active-icon {
    background-color: #FC6200;
}

.active-icon-title {
    background: linear-gradient(90deg, #000 0.75%, #FC6200 27.7%);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.feature-container {
    flex: 1 1;
}

.feature-container:has(.inner-circle:hover) .inactive-icon-title {
    cursor: pointer;
    background: linear-gradient(90deg, #000 0.75%, #FC6200 27.7%);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.active-icon svg path {
    fill: #FFF;
    stroke: #FC6200;
}

.number {
    color: #8496AD;
    font-family: "General Sans";
    font-size: 18px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
}

.title {
    color: var(--Black, #000);
    font-family: "General Sans Medium";
    font-size: 24px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
}

.description {
    color: var(--Black, #000);
    font-family: "General Sans";
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 24px;
}

span.more:hover {
    cursor: pointer;
}

span.more {
    color: var(--Color-3, #FC6200);
    font-family: "General Sans";
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 24px;
    text-decoration-line: underline;
}

span.more:visited {
    color: var(--Color-3, #FC6200);
}

.multi-cluster-image-outer-border {
    border-radius: 15px;
    border: 1px solid #B4C6D9;
    background: rgba(238, 244, 250, 0.42);
    padding: 10px;
}

.multi-cluster-image-inner-border {
    border-radius: 11px;
    border: 6px solid #C9E1E3;
    background: #FFF;
}

/* Adjust size for a 1280px screen */
@media screen and (max-width: 1280px) {}

/* Further adjustments for smaller screens */
@media screen and (max-width: 768px) {
    .content-body {
        width: 90%;
    }   

    .oneClick-app-multiCluster {
        flex-direction: column;
    }       
}

@media screen and (max-width: 480px) {
  
}
</style>