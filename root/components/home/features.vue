<script setup>
import { ref } from 'vue';

const features = ref([
    { title: 'End to end Monitoring', imgSrc: '../../assets/images/end-to-end.png', content: 'Dive into the dynamic world of QuickOps monitoring, where you get to keep a sharp eye on your Kubernetes deployments like never before! This feature transforms complex data into vibrant, real-time visualizations of CPU, memory, network traffic, and storage stats. With this at your fingertips, you’re not just managing infrastructure—you’re orchestrating a finely-tuned symphony. Spot potential issues before they cause a glitch and ensure everything is running smoothly, all while enjoying an intuitive, engaging, and powerful monitoring experience.' },
    { title: 'Integrated CI/CD', imgSrc: '../../assets/images/ci-cd.png', content: 'Elevate Your CI/CD Experience with QuickOps. Eliminate the need for multiple tools and complex configurations with our integrated, intuitive interface. QuickOps allows you to manage your entire CI/CD pipeline in one place, ensuring seamless and error-free code deployments. Focus on innovation while QuickOps handles the automation for you.' },
    { title: 'Database Management', imgSrc: '../../assets/images/database.png', content: 'QuickOps makes database management a breeze! Deploy and configure databases within your Kubernetes environment effortlessly using our intuitive interface.Need a backup? You can create a database dump with just one click. Enjoy seamless deployments and automated backups with minimal complexity, letting you focus more on developing your applications!' },
    { title: 'Dynamic Staging', imgSrc: '../../assets/images/staging.png', content: 'QuickOps makes managing your SDLC a breeze! With just a few clicks, you can effortlessly set up and handle different stages of your development process. Whether you\'r moving from dev to testing or prepping for final deployment, our easy-to-use interface streamlines the entire journey. Get your stages organized and keep your workflow smooth—QuickOps takes the hassle out of staging so you can focus on building awesome projects!' },
    { title: 'Integrated AI', imgSrc: '../../assets/images/clip-path-group.png', content: 'Our AI support is your go-to for all queries, providing instant, accurate answers to keep you moving forward. Whether you\'re troubleshooting, looking for guidance, or need a quick tip, our AI has you covered with the right information at the right time.' },
]);

// Track the index of the expanded item
const expandedIndex = ref(0);
const imagePath = ref('../../assets/images/end-to-end.png');

const toggleExpand = (index, newPath) => {
    imagePath.value = newPath
    // Toggle the expanded item
    expandedIndex.value = expandedIndex.value === index ? null : index;
};
</script>

<template>
    <v-container class="container">
        <div class="content-body">
            <div class="d-flex" style="width: 100%;" data-aos="fade-up" data-aos-delay="100">
                <div class="d-flex flex-column ga-5 feature-container" style="width: 50%;">
                    <div class="d-flex ga-1 align-center">
                        <div class="little-bar"></div>
                        <div class="features">Features</div>
                        <div>⚡️</div>
                    </div>
                    <div class="simplified-developer pb-10">Simplified Developer Experience on One AI-Powered Robust
                        Platform
                    </div>
                    <div v-for="(feature, index) in features" :key="index" class="feature-item"
                        @click="toggleExpand(index, feature.imgSrc)">
                        <p
                            :class="{ 'inactive-feature pb-7': expandedIndex != index, 'active-feature pb-7': expandedIndex === index }">
                            {{ feature.title }}
                        </p>
                        <div v-if="expandedIndex === index" class="feature-content">
                            <p class="pb-7">{{ feature.content }}</p>
                        </div>
                    </div>
                </div>
                <div class="d-flex justify-end align-end feature-specific-img" style="width: 50%;">
                    <img :src="imagePath" alt="" />
                </div>
            </div>

            <div class="d-flex justify-center align-center cloud-native-environment px-16 ga-16" style="width: 100%;"
                data-aos="fade-up" data-aos-delay="200">
                <div class="d-flex flex-column justify-center align-center ga-16 cloud-native-icon-container"
                    style="width: 50%;">
                    <div class="d-flex ga-16 horizontal-gap">
                        <div>
                            <svg xmlns="http://www.w3.org/2000/svg" width="105" height="96" viewBox="0 0 105 96"
                                fill="none">
                                <rect x="0.5" y="0.5" width="104" height="95" rx="7.5" fill="white" stroke="#ECEFF3" />
                                <path
                                    d="M66.4281 41.3013C65.3223 34.8833 59.793 30 53.1777 30H52.842C46.207 30 40.7172 34.8633 39.5719 41.3013C33.154 41.3013 28 46.623 28 53.1407C28 54.197 28.1382 55.1936 28.3752 56.1703C29.9945 56.2899 31.9494 56.3098 34.2796 56.0906C37.8934 55.8115 42.8104 54.5359 46.8586 52.3035C46.5427 52.762 42.8697 58.7813 33.2923 63.0467C35.1485 64.2825 37.3602 65 39.7694 65H66.2306C72.7275 65 78 59.6982 78 53.1606C78 46.623 72.846 41.3212 66.4084 41.3212L66.4281 41.3013ZM49.2678 55.7119C49.2678 55.7119 49.2678 53.918 48.6754 51.0279C48.6754 51.0279 46.2464 50.3702 43.3239 49.8121C43.3239 49.8121 50.1959 47.5997 52.7828 45.9055C52.7828 45.9055 52.1311 50.5695 49.2678 55.7318V55.7119Z"
                                    fill="#FC6200" />
                            </svg>
                        </div>
                        <div class="cloud-native-icon">
                            <img src="../../assets/images/google-cloud.png" alt="">
                        </div>
                        <div class="cloud-native-icon">
                            <img src="../../assets/images/aws.png" alt="">
                        </div>
                    </div>

                    <div class="d-flex ga-16 horizontal-gap">
                        <div>
                            <svg xmlns="http://www.w3.org/2000/svg" width="105" height="96" viewBox="0 0 105 96"
                                fill="none">
                                <rect x="0.5" y="0.5" width="104" height="95" rx="7.5" fill="white" stroke="#ECEFF3" />
                                <path
                                    d="M52.8183 61.2077V69.6364C67.1044 69.6364 78.2277 55.8349 73.5544 40.8646C71.5122 34.3225 66.3139 29.1241 59.7718 27.0819C44.8016 22.4086 31 33.5322 31 47.8184H39.4479C39.4492 47.8184 39.4502 47.8162 39.4502 47.8162C39.4514 38.8506 48.3242 31.919 57.7502 35.3394C61.2423 36.6067 64.0277 39.3917 65.2958 42.8836C68.7166 52.3041 61.7955 61.1734 52.8376 61.1861V52.7847L44.4142 52.7842L44.4127 61.2077H52.8183ZM44.4112 67.681H37.9402L37.9387 61.2077H44.4127L44.4112 67.681ZM37.9431 61.2077H32.5184C32.5162 61.2077 32.5145 61.2062 32.5145 61.2062V55.7839C32.5145 55.7839 32.5162 55.78 32.5184 55.78H37.9392C37.9414 55.78 37.9431 55.7817 37.9431 55.7817V61.2077Z"
                                    fill="#0080FF" />
                            </svg>
                        </div>
                        <div class="cloud-native-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="50" height="48" viewBox="0 0 50 48"
                                fill="none">
                                <g clip-path="url(#clip0_4961_9414)">
                                    <path
                                        d="M25.1688 0.683775C25.5986 0.705056 26.0197 0.809798 26.4074 0.991858L43.3089 8.92979C43.7464 9.13513 44.1308 9.43393 44.4335 9.80397C44.7363 10.174 44.9496 10.6058 45.0577 11.0672L49.2274 28.8978C49.3237 29.3087 49.3345 29.7341 49.2591 30.1491C49.1837 30.564 49.0237 30.96 48.7886 31.3136C48.7316 31.4001 48.6703 31.4838 48.6049 31.5644L36.9063 45.8615C36.6035 46.2315 36.2191 46.5302 35.7816 46.7354C35.3442 46.9407 34.8649 47.0472 34.3794 47.0471L15.6189 47.0429C15.1336 47.0432 14.6544 46.937 14.217 46.7322C13.7795 46.5273 13.395 46.229 13.092 45.8594L1.39777 31.5601C1.0948 31.19 0.881306 30.758 0.773155 30.2964C0.665001 29.8347 0.66497 29.3553 0.773071 28.8936L4.94927 11.063C5.05736 10.6015 5.27069 10.1698 5.57344 9.79972C5.87618 9.42968 6.26056 9.13089 6.698 8.92554L23.6017 0.991858C24.0894 0.762841 24.6282 0.656906 25.1688 0.683775Z"
                                        fill="#326CE5" />
                                    <path
                                        d="M25.0018 6.75171C25.5605 6.75176 26.0135 7.2464 26.0134 7.85656C26.0134 7.86592 26.0115 7.87487 26.0113 7.88418C26.0121 7.96709 26.0162 8.06696 26.0134 8.13915C26.0001 8.49107 25.922 8.76041 25.8751 9.08464C25.79 9.7786 25.7187 10.3539 25.7627 10.8885C25.8055 11.0901 25.9565 11.2745 26.0912 11.4027L26.115 11.8234C26.7221 11.8728 27.3333 11.9634 27.9437 12.0996C30.5705 12.6858 32.832 14.0158 34.5539 15.8115C34.6656 15.7366 34.8611 15.5987 34.9192 15.5565C35.0998 15.5805 35.2824 15.6353 35.5201 15.4992C35.9728 15.1996 36.3852 14.7861 36.8841 14.2881C37.1127 14.0498 37.2782 13.8229 37.5499 13.5933C37.6115 13.5411 37.7057 13.4706 37.7747 13.4169C37.987 13.2505 38.2375 13.1637 38.4793 13.1556C38.7903 13.1451 39.0897 13.2646 39.2856 13.5062C39.6339 13.9356 39.5224 14.5919 39.037 14.9722C39.0321 14.9761 39.0269 14.9791 39.0219 14.9828C38.9552 15.036 38.8735 15.1041 38.8122 15.1486C38.524 15.3578 38.2607 15.4648 37.9735 15.6309C37.3685 15.9982 36.8669 16.3027 36.4691 16.6699C36.3137 16.8327 36.2865 17.1195 36.2659 17.2435L35.9416 17.5283C37.6774 20.0958 38.4807 23.2673 38.0059 26.4988L38.4296 26.6199C38.5413 26.7616 38.6991 26.9847 38.8641 27.0512C39.3846 27.2124 39.9704 27.2715 40.6777 27.3444C41.0097 27.3716 41.2962 27.3554 41.6482 27.4209C41.7257 27.4353 41.8337 27.463 41.9184 27.4825C41.9214 27.4831 41.9241 27.484 41.9271 27.4847C41.9317 27.4857 41.9378 27.4879 41.9422 27.4889C42.5385 27.6305 42.9215 28.1692 42.7982 28.7C42.6749 29.2309 42.0924 29.5537 41.4926 29.4266C41.4883 29.4257 41.482 29.4255 41.4775 29.4245C41.4707 29.423 41.4647 29.4198 41.458 29.4182C41.3744 29.4001 41.2696 29.38 41.1965 29.3608C40.8504 29.2697 40.5997 29.1359 40.2886 29.0187C39.6192 28.7827 39.0648 28.5856 38.5247 28.5088C38.2992 28.4914 38.0615 28.6456 37.9433 28.7106L37.5023 28.6363C36.4875 31.7287 34.361 34.2282 31.6682 35.7965L31.8519 36.23C31.7857 36.3983 31.7126 36.626 31.7619 36.7922C31.9583 37.2927 32.2946 37.821 32.6776 38.4099C32.8631 38.682 33.0528 38.8932 33.2202 39.2046C33.2602 39.2791 33.3112 39.3936 33.3499 39.4723C33.6099 40.0191 33.4192 40.6489 32.9197 40.8852C32.4171 41.1231 31.7933 40.8722 31.5233 40.3243C31.5229 40.3235 31.5215 40.323 31.5212 40.3222C31.5209 40.3216 31.5214 40.3207 31.5212 40.3201C31.4827 40.2424 31.4282 40.1403 31.3958 40.0672C31.2525 39.7445 31.2048 39.4679 31.104 39.1557C30.8363 38.4948 30.6892 37.8014 30.3208 37.3693C30.2199 37.251 30.0554 37.2055 29.8848 37.1606L29.6557 36.7527C27.3082 37.6384 24.6805 37.876 22.0555 37.2902C21.4567 37.1566 20.8786 36.9836 20.3198 36.776C20.2554 36.8883 20.1357 37.1041 20.1036 37.1585C19.9303 37.2139 19.7411 37.2425 19.587 37.4666C19.3113 37.9295 19.1228 38.4772 18.8931 39.1387C18.7923 39.4509 18.7425 39.7275 18.5991 40.0502C18.5665 40.1238 18.5123 40.2273 18.4738 40.3052C18.2044 40.8549 17.5786 41.1066 17.0752 40.8682C16.5758 40.6318 16.3849 40.002 16.6451 39.4553C16.6837 39.3766 16.7369 39.2621 16.7769 39.1876C16.9443 38.8762 17.134 38.6672 17.3195 38.3951C17.7025 37.8061 18.0202 37.3169 18.2165 36.8164C18.2987 36.5583 18.2027 36.3977 18.1387 36.23C18.177 36.1868 18.259 35.9431 18.3073 35.8284C15.5089 34.2042 13.4447 31.6115 12.4753 28.6171C12.3444 28.6374 12.1169 28.6769 12.043 28.6915C11.8909 28.5929 11.751 28.4642 11.4767 28.4854C10.9366 28.5622 10.3822 28.7594 9.71283 28.9953C9.40168 29.1125 9.15105 29.2485 8.80496 29.3395C8.73181 29.3588 8.62702 29.3767 8.5434 29.3948C8.53668 29.3964 8.53072 29.3996 8.52395 29.4012C8.51943 29.4021 8.51315 29.4023 8.50882 29.4033C7.90894 29.5302 7.32642 29.2076 7.20322 28.6766C7.08004 28.1458 7.4629 27.607 8.05921 27.4655C8.14594 27.4462 8.26895 27.4132 8.35318 27.3976C8.7052 27.332 8.9917 27.3482 9.32374 27.3211C10.031 27.2482 10.6168 27.189 11.1373 27.0279C11.3496 26.9469 11.5005 26.6987 11.574 26.5965L11.9825 26.4797C11.7707 24.9734 11.8278 23.4057 12.1943 21.8372C12.5643 20.254 13.2181 18.8061 14.0901 17.5304C13.9853 17.4367 13.7874 17.2645 13.7312 17.2138C13.7148 17.0354 13.7289 16.8483 13.541 16.6508C13.1432 16.2836 12.6416 15.9791 12.0365 15.6118C11.7494 15.4457 11.4839 15.3386 11.1957 15.1295C11.1305 15.0822 11.0415 15.0072 10.973 14.9531C10.4878 14.5726 10.3761 13.9164 10.7245 13.4871C11.0729 13.0578 11.748 13.0173 12.2333 13.3978C12.3023 13.4516 12.396 13.5217 12.4581 13.5742C12.7297 13.8038 12.8974 14.0307 13.126 14.2689C13.6249 14.767 14.0373 15.1826 14.49 15.4822C14.6861 15.5944 14.9735 15.5556 15.1039 15.548L15.4886 15.8179C17.6826 13.5564 20.6699 12.1106 23.8864 11.8298C23.8954 11.6973 23.9072 11.4578 23.9102 11.3857C24.0419 11.2619 24.2009 11.1561 24.2409 10.8885C24.2849 10.3539 24.2114 9.7786 24.1263 9.08464C24.0794 8.76041 24.0013 8.49107 23.988 8.13915C23.985 8.05915 23.9898 7.94306 23.9902 7.85656C23.9902 7.2464 24.4431 6.75165 25.0018 6.75171ZM26.2685 14.4644L26.5689 19.6806L26.5906 19.6912C26.6107 20.1579 27.0014 20.5305 27.4811 20.5305C27.6776 20.5305 27.859 20.4684 28.0064 20.3626L28.015 20.3669L32.3663 17.3349C31.029 16.0423 29.3185 15.0871 27.3471 14.6471C26.987 14.5668 26.6271 14.5071 26.2685 14.4644ZM23.7329 14.4644C21.4314 14.7427 19.3029 15.767 17.6718 17.337L21.995 20.3499L22.0101 20.3435C22.3939 20.619 22.9345 20.5506 23.2336 20.182C23.3561 20.031 23.4204 19.8535 23.4281 19.6742L23.4325 19.6721L23.7329 14.4644ZM33.9443 19.2833L29.9713 22.7763L29.9756 22.7975C29.617 23.104 29.5641 23.6357 29.8632 24.0044C29.9857 24.1554 30.1497 24.2567 30.3258 24.304L30.3301 24.321L35.4228 25.7658C35.682 23.4361 35.1234 21.1714 33.9443 19.2833ZM16.0874 19.2854C15.4971 20.2259 15.05 21.2763 14.7839 22.4151C14.521 23.5402 14.455 24.6633 14.5634 25.7488L19.6821 24.2997L19.6864 24.2785C20.1448 24.1553 20.4265 23.697 20.3198 23.2374C20.2761 23.049 20.1744 22.8897 20.0366 22.772L20.0388 22.7614L16.0874 19.2854ZM25.8167 23.0461H24.189L23.1774 24.2891L23.5405 25.8401L25.0018 26.5307L26.4673 25.838L26.8305 24.287L25.8167 23.0461ZM20.5986 27.2998C20.5294 27.2964 20.4606 27.3025 20.3933 27.3147L20.3846 27.3041L15.1168 28.1794C15.8878 30.3084 17.363 32.1528 19.3341 33.3871L21.379 28.5321L21.3725 28.5236C21.5603 28.0946 21.3723 27.5915 20.9402 27.3869C20.8295 27.3345 20.7139 27.3055 20.5986 27.2998ZM29.446 27.3211C29.044 27.3266 28.6834 27.6009 28.59 28.0031C28.5463 28.1914 28.5676 28.378 28.6398 28.5428L28.6246 28.5619L30.6479 33.368C32.5395 32.1748 34.0462 30.3884 34.8522 28.1964L29.6298 27.3253L29.6211 27.3359C29.5627 27.3254 29.5035 27.3203 29.446 27.3211ZM25.0342 29.4266C24.8942 29.4216 24.7521 29.4498 24.617 29.5138C24.44 29.5976 24.3032 29.7295 24.2171 29.8877H24.1977L21.6232 34.4601C21.9573 34.5702 22.3008 34.6643 22.6521 34.7427C24.6211 35.1821 26.5837 35.049 28.3609 34.4537L25.7929 29.8898H25.7886C25.6345 29.6067 25.3423 29.4378 25.0342 29.4266Z"
                                        fill="white" stroke="#326CE5" stroke-width="0.25" />
                                </g>
                                <defs>
                                    <clipPath id="clip0_4961_9414">
                                        <rect width="50" height="47.7273" fill="white"
                                            transform="matrix(-1 0 0 1 50 0)" />
                                    </clipPath>
                                </defs>
                            </svg>
                        </div>
                        <div>
                            <svg xmlns="http://www.w3.org/2000/svg" width="105" height="96" viewBox="0 0 105 96"
                                fill="none">
                                <rect x="0.5" y="0.5" width="104" height="95" rx="7.5" fill="white" stroke="#ECEFF3" />
                                <path
                                    d="M50.3088 64.4217C56.2265 63.3562 61.1142 62.4745 61.1703 62.4623L61.2724 62.4403L55.6855 55.6669C52.6127 51.9415 50.0986 48.879 50.0986 48.8614C50.0986 48.8279 55.8675 32.6356 55.9 32.5779C55.9108 32.5587 59.8368 39.4673 65.4167 49.3248C70.6408 58.5535 74.9478 66.1627 74.9878 66.234L75.0606 66.3636L57.3049 66.3613L39.5493 66.359L50.3088 64.4217ZM29 62.3561C29 62.3466 31.6325 57.6887 34.8501 52.0053L40.7001 41.6719L47.5177 35.8404C51.2673 32.6331 54.3453 30.005 54.3577 30.0001C54.37 29.9955 54.3207 30.122 54.2481 30.2815C54.1754 30.4409 50.8441 37.7238 46.8451 46.4657L39.5743 62.3599L34.2871 62.3667C31.3792 62.3704 29 62.3657 29 62.3561Z"
                                    fill="#0089D6" />
                            </svg>
                        </div>
                    </div>
                </div>
                <div class="d-flex flex-column ga-14 cloud-native-content" style="width: 50%;">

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
                            <v-btn density="default" class="demo-btn">Book a Demo
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14"
                                    fill="none">
                                    <path
                                        d="M12.6536 7.16751C12.6314 7.22118 12.5994 7.26954 12.5592 7.30979L8.47585 11.3931C8.39068 11.4783 8.27867 11.5214 8.16667 11.5214C8.05467 11.5214 7.94265 11.4789 7.85748 11.3931C7.68657 11.2222 7.68657 10.9451 7.85748 10.7742L11.1941 7.43753H1.75C1.5085 7.43753 1.3125 7.24153 1.3125 7.00003C1.3125 6.75853 1.5085 6.56253 1.75 6.56253H11.1936L7.85691 3.22588C7.686 3.05497 7.686 2.77786 7.85691 2.60695C8.02783 2.43603 8.30493 2.43603 8.47585 2.60695L12.5592 6.69028C12.5994 6.73053 12.6314 6.77889 12.6536 6.83255C12.6979 6.93989 12.6979 7.06018 12.6536 7.16751Z"
                                        fill="white" />
                                </svg>
                            </v-btn>
                        </div>
                        <div>
                            <v-btn density="default" class="talk-to-expert-btn">Talk to an Expert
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
    padding: 0 0 100px 0;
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
    /* transition: all 0.5s ease; */
}

.cloud-native-environment {
    height: 550px;
    border-radius: 15px;
    border: 1px solid #EAEDF0;
    background: #FFF;
}

.cloud-native-icon-container {
    height: 400px;
    border-radius: 10px;
    border: 1px solid #DFE3EE;
    /* background: rgba(255, 255, 255, 0.60); */
    /* background: linear-gradient(180deg, #FFF 0%, #EDF2F6 100%); */
    background: url('../assets/images/feature-inner-bg.png');
    background-size: cover;
    background-position: 50% 50%;
    background-repeat: no-repeat;
    box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.25);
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
    color: #FFF;
    border-radius: 6px;
    background: var(--Color-3, #FC6200);
    text-transform: unset !important;
}

.talk-to-expert-btn {
    border-radius: 6px;
    border: 1px solid #DCE4ED;
    background: #FFF;
    text-transform: unset !important;
}

/* Adjust size for a 1280px screen */
@media screen and (max-width: 1280px) {
    .cloud-native-icon-container .horizontal-gap {
        gap: 30px !important;
    }

    .cloud-native-content {
        gap: 20px !important;
    }

    .compatible-with {
        font-size: 34px;
    }
}

/* Further adjustments for smaller screens */
@media screen and (max-width: 768px) {
    .content-body {
        width: 90%;
    }
    .cloud-native-environment {
        flex-direction: column;
        height: 100%;
        padding: 40px 0 40px 0 !important;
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
    }

    .cloud-native-icon-container {
        width: 90% !important;
    }

    .cloud-native-icon-container svg {
        width: 80px;
        height: 80px;
    }

    .cloud-native-icon-container .cloud-native-icon {
        /* width: 80px;     */
        height: 80px;    
    }

    .cloud-native-icon-container .horizontal-gap {
        gap: 10px !important;
    }

    .feature-container {
        width: 100% !important;
    }

    .feature-specific-img {
        display: none !important;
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