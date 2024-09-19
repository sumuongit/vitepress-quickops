<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from 'vue'
import { useDisplay } from 'vuetify';
import ReusableNavbar from './reusable-component/reusable-navbar.vue';

// Initialize Vuetify's display service
//const display = useDisplay();

const { mdAndUp } = useDisplay();

// Define the drawer state as a reactive variable
const drawer = ref(false);

const menuItems = ref([
    // { title: 'Home', link: '/' },
    { title: 'Solutions', link: '/solutions' },
    { title: 'Pricing', link: '/pricing' },
    { title: 'Blog', link: '/blog' },
    { title: 'Contact Us', link: '/contact-us' }
]);

const navBarMenuClass = ref('navbar-menu-home');

// Define a reactive variable to track the current route
const currentPath = ref('');

// Click handler to close the drawer
const handleOutsideClick = (event) => {
    const drawerElement = document.querySelector('.v-navigation-drawer');
    const navIconElement = document.querySelector('.v-app-bar-nav-icon');

    // Check if the click is outside the drawer and hamburger icon
    // if (drawerElement && !drawerElement.contains(event.target) && !navIconElement.contains(event.target)) {
    //     drawer.value = false;
    // }

    if (
        drawerElement && navIconElement &&
        !drawerElement.contains(event.target) &&
        !navIconElement.contains(event.target)
    ) {
        drawer.value = false;
    }
};

onMounted(() => {
    if (typeof window !== 'undefined') {
        currentPath.value = window.location.pathname;
    }
    // Attach the click event listener when the component is mounted
    document.addEventListener('click', handleOutsideClick);
});

onBeforeUnmount(() => {
    // Clean up the event listener when the component is destroyed
    document.removeEventListener('click', handleOutsideClick);
});

// Computed property to determine if the viewport is mdAndUp
const isMdAndUp = computed(() => mdAndUp.value);
</script>

<template>
    <v-app>
        <v-app-bar app flat color="transparent">
            <v-toolbar-title class="flex-grow-1 justify-start align-center">
                <a href="/">
                    <svg class="logo" xmlns="http://www.w3.org/2000/svg" width="169" height="30" viewBox="0 0 169 30"
                        fill="none">
                        <path
                            d="M31.1857 9.08648C30.2883 3.92626 25.8011 0 20.4326 0H20.1601C14.7755 0 10.3204 3.91023 9.39096 9.08648C4.18266 9.08648 0 13.3653 0 18.6057C0 19.455 0.112178 20.2563 0.304485 21.0415C1.61858 21.1377 3.20511 21.1537 5.09612 20.9774C8.0288 20.7531 12.0192 19.7274 15.3044 17.9326C15.048 18.3012 12.0672 23.1409 4.29484 26.5703C5.80125 27.5639 7.59611 28.1408 9.55122 28.1408H31.0254C36.2978 28.1408 40.5767 23.878 40.5767 18.6217C40.5767 13.3653 36.394 9.10251 31.1697 9.10251L31.1857 9.08648ZM17.2595 20.6729C17.2595 20.6729 17.2595 19.2306 16.7787 16.9069C16.7787 16.9069 14.8076 16.3781 12.4358 15.9294C12.4358 15.9294 18.0127 14.1505 20.112 12.7884C20.112 12.7884 19.5832 16.5384 17.2595 20.689V20.6729Z"
                            fill="#FC6200" />
                        <path
                            d="M61.1868 23.3494L62.533 24.5353L60.9464 26.3783L59.4721 25.0962C58.19 26.0738 56.5875 26.6347 54.8567 26.6347C50.7061 26.6347 47.1484 23.1892 47.1484 19.1187C47.1484 15.0482 50.6901 11.6348 54.8567 11.6348C59.0234 11.6348 62.565 15.0482 62.565 19.1187C62.565 20.6732 62.0522 22.1315 61.1868 23.3655V23.3494ZM57.1804 23.093L55.4977 21.6187L57.0843 19.7757L58.8311 21.2982C59.1836 20.6411 59.3759 19.8879 59.3759 19.1027C59.3759 16.5867 57.3086 14.4392 54.8567 14.4392C52.4048 14.4392 50.3535 16.5867 50.3535 19.1027C50.3535 21.6187 52.4208 23.7821 54.8567 23.7821C55.7061 23.7821 56.5074 23.5257 57.1804 23.093Z"
                            fill="#FC6200" />
                        <path
                            d="M74.8893 15.4482V26.3615H71.8124V24.9834C71.1553 25.9769 69.9374 26.6019 68.5271 26.6019C66.1553 26.6019 64.4727 24.8551 64.4727 22.3872V15.4482H67.4534V21.7302C67.4534 23.0763 68.3028 24.0058 69.5207 24.0058C70.8027 24.0058 71.7963 23.0763 71.7963 21.8904V21.9545L71.8124 15.4321H74.8893V15.4482Z"
                            fill="#FC6200" />
                        <path
                            d="M77.1641 12.2595C77.1641 11.3941 77.9012 10.6089 78.8467 10.6089C79.7922 10.6089 80.4974 11.3941 80.4974 12.2595C80.4974 13.189 79.7602 13.9422 78.8467 13.9422C77.9333 13.9422 77.1641 13.189 77.1641 12.2595ZM77.2923 15.4486H80.3692V26.362H77.2923V15.4486Z"
                            fill="#FC6200" />
                        <path
                            d="M82.2266 20.8975C82.2266 17.7885 84.9669 15.1924 88.2041 15.1924C89.9829 15.1924 91.4252 15.9135 92.4829 17.0513L90.4316 18.7981C89.8868 18.1892 89.0214 17.7885 88.172 17.7885C86.5695 17.7885 85.2233 19.1988 85.2233 20.8654C85.2233 22.5321 86.5695 24.0064 88.2041 24.0064C89.0534 24.0064 89.9348 23.5898 90.5118 22.9487L92.563 24.6795C91.4893 25.8654 90.015 26.6026 88.1881 26.6026C84.9509 26.6026 82.2426 23.9904 82.2426 20.8814L82.2266 20.8975Z"
                            fill="#FC6200" />
                        <path
                            d="M100.546 20.2889L104.744 26.3625H101.203L98.4945 22.276L97.1804 23.6863V26.3625H94.1035V11.603H97.1804V20.1446L101.235 15.4331H104.777L100.53 20.2568L100.546 20.2889Z"
                            fill="#FC6200" />
                        <path
                            d="M105.527 19.1026C105.527 15.0321 109.069 11.6187 113.236 11.6187C117.402 11.6187 120.944 15.0321 120.944 19.1026C120.944 23.1731 117.434 26.6186 113.236 26.6186C109.037 26.6186 105.527 23.1731 105.527 19.1026ZM117.739 19.1026C117.739 16.5866 115.672 14.4392 113.22 14.4392C110.768 14.4392 108.716 16.5866 108.716 19.1026C108.716 21.6186 110.784 23.782 113.22 23.782C115.655 23.782 117.739 21.6346 117.739 19.1026Z"
                            fill="#FC6200" />
                        <path
                            d="M134.696 20.898C134.696 24.2474 132.581 26.6192 129.68 26.6192C128.158 26.6192 126.891 25.9621 126.026 24.8243V30.0006H122.949V15.4654H126.026V16.9878C126.891 15.866 128.158 15.209 129.68 15.209C132.597 15.209 134.696 17.5647 134.696 20.9141V20.898ZM131.699 20.898C131.699 19.0872 130.497 17.7891 128.783 17.7891C127.292 17.7891 126.186 18.8949 126.026 20.4654V21.3147C126.202 22.9173 127.292 24.023 128.783 24.023C130.497 24.023 131.699 22.741 131.699 20.898Z"
                            fill="#FC6200" />
                        <path
                            d="M135.816 24.968L137.147 22.8366C138.124 23.5257 139.342 24.0545 140.8 24.0545C141.618 24.0545 142.211 23.718 142.211 23.2372C142.211 22.5641 141.409 22.3558 140.288 22.0513C138.044 21.5064 136.313 20.8975 136.297 18.734C136.281 16.6667 137.98 15.1924 140.56 15.1924C142.114 15.1924 143.669 15.7373 144.871 16.5385L143.621 18.734C142.627 18.1251 141.489 17.7565 140.56 17.7565C139.807 17.7565 139.278 18.0289 139.278 18.4135C139.278 19.0065 139.727 19.1667 141.201 19.5674C143.076 20.0481 145.175 20.6891 145.175 23.077C145.175 25.2244 143.429 26.6026 140.736 26.6026C138.989 26.6026 137.131 26.0096 135.816 24.9519V24.968Z"
                            fill="#FC6200" />
                        <path
                            d="M147.086 25.176C147.086 24.4549 147.695 23.7979 148.496 23.7979C149.249 23.7979 149.874 24.4549 149.874 25.176C149.874 25.9613 149.265 26.6183 148.496 26.6183C147.695 26.6183 147.086 25.9613 147.086 25.176Z"
                            fill="#FC6200" />
                        <path
                            d="M152.34 12.3716C152.34 11.7145 152.885 11.1216 153.606 11.1216C154.279 11.1216 154.856 11.7145 154.856 12.3716C154.856 13.0286 154.279 13.6376 153.606 13.6376C152.885 13.6376 152.34 13.0447 152.34 12.3716ZM152.548 15.4485H154.631V26.3619H152.548V15.4485Z"
                            fill="#FC6200" />
                        <path
                            d="M156.859 20.8975C156.859 17.7885 159.504 15.1924 162.629 15.1924C165.754 15.1924 168.35 17.7885 168.35 20.8975C168.35 24.0064 165.738 26.6186 162.629 26.6186C159.52 26.6186 156.859 24.0064 156.859 20.8975ZM166.25 20.8975C166.25 18.7821 164.584 17.0193 162.629 17.0193C160.673 17.0193 158.959 18.7981 158.959 20.8975C158.959 22.9968 160.625 24.8077 162.629 24.8077C164.632 24.8077 166.25 23.0289 166.25 20.8975Z"
                            fill="#FC6200" />
                    </svg>
                </a>
            </v-toolbar-title>
            <v-spacer></v-spacer>
            <v-toolbar-items class="flex-grow-1 justify-center align-center" v-if="isMdAndUp">
                <ReusableNavbar :class="navBarMenuClass" :menuItems="menuItems" :currentPath="currentPath">
                </ReusableNavbar>
            </v-toolbar-items>
            <v-spacer></v-spacer>
            <!-- Desktop Menu Items -->
            <v-toolbar-items class="flex-grow-1 ga-10 pr-5 justify-end align-center" v-if="isMdAndUp">
                <!-- <v-btn flat class="login-btn">Login</v-btn> -->
                <v-btn flat href="/book-a-demo" class="elevation-0 sign-up-btn">
                    <span style="margin-right: 5px;">Book a Demo</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path
                            d="M12.6536 7.16751C12.6314 7.22118 12.5994 7.26954 12.5592 7.30979L8.47585 11.3931C8.39068 11.4783 8.27867 11.5214 8.16667 11.5214C8.05467 11.5214 7.94265 11.4789 7.85748 11.3931C7.68657 11.2222 7.68657 10.9451 7.85748 10.7742L11.1941 7.43753H1.75C1.5085 7.43753 1.3125 7.24153 1.3125 7.00003C1.3125 6.75853 1.5085 6.56253 1.75 6.56253H11.1936L7.85691 3.22588C7.686 3.05497 7.686 2.77786 7.85691 2.60695C8.02783 2.43603 8.30493 2.43603 8.47585 2.60695L12.5592 6.69028C12.5994 6.73053 12.6314 6.77889 12.6536 6.83255C12.6979 6.93989 12.6979 7.06018 12.6536 7.16751Z"
                            fill="black" />
                    </svg>
                </v-btn>
            </v-toolbar-items>
            <!-- Mobile Menu Button -->
            <v-app-bar-nav-icon @click="drawer = !drawer" v-if="!isMdAndUp"></v-app-bar-nav-icon>
        </v-app-bar>
        <!-- Mobile Navigation Drawer -->
        <v-navigation-drawer v-model="drawer" app temporary>
            <ReusableNavbar :class="navBarMenuClass" :menuItems="menuItems" :currentPath="currentPath" />
            <v-divider></v-divider>
            <!-- <v-btn flat class="login-btn">Login</v-btn> -->
            <v-btn flat href="/book-a-demo" class="sign-up-btn">
                <span style="margin-right: 5px;">Book a Demo</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path
                        d="M12.6536 7.16751C12.6314 7.22118 12.5994 7.26954 12.5592 7.30979L8.47585 11.3931C8.39068 11.4783 8.27867 11.5214 8.16667 11.5214C8.05467 11.5214 7.94265 11.4789 7.85748 11.3931C7.68657 11.2222 7.68657 10.9451 7.85748 10.7742L11.1941 7.43753H1.75C1.5085 7.43753 1.3125 7.24153 1.3125 7.00003C1.3125 6.75853 1.5085 6.56253 1.75 6.56253H11.1936L7.85691 3.22588C7.686 3.05497 7.686 2.77786 7.85691 2.60695C8.02783 2.43603 8.30493 2.43603 8.47585 2.60695L12.5592 6.69028C12.5994 6.73053 12.6314 6.77889 12.6536 6.83255C12.6979 6.93989 12.6979 7.06018 12.6536 7.16751Z"
                        fill="black" />
                </svg>
            </v-btn>
        </v-navigation-drawer>
    </v-app>
</template>

<style scoped>
.v-app-bar {
    padding: 5px 10px;
    position: absolute !important;
}

.v-app-bar-nav-icon {
    display: none;
}

.sign-up-btn {
    color: var(--Black, #000);
    font-family: "General Sans Medium";
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 24px;
    letter-spacing: -0.16px;
    height: 44px !important;
    border-radius: 6px;
    border: 1px solid #DCE2EC;
    background: #FFF;
    text-transform: unset !important;
    text-decoration: none;
}

.sign-up-btn:hover {
    color: var(--Black, #000);
}

.login-btn {
    height: 44px !important;
    text-transform: unset !important;
}

.logo {
    width: 169px;
}

.v-toolbar-title {
    flex: 1 1 auto;
}

/* Adjust size for a 1280px screen */
@media screen and (max-width: 1280px) {
    /* .logo {
        width: 120px;
    } */
}

/* Further adjustments for smaller screens */
@media screen and (max-width: 768px) {
    /* .v-navigation-drawer {
        background: url('/images/contact-us/contact-info-bg.png') no-repeat;
        background-size: cover;
        background-position: 100% 0%;
    } */

    /* .logo {
        width: 120px;
    } */

    /* .v-toolbar-items {
        display: none;
    } */

    .v-app-bar-nav-icon {
        display: block;
    }

    .sign-up-btn {
        margin-left: 18px;
    }
}

@media screen and (max-width: 480px) {
    /* .logo {
        width: 100px;
    } */
}
</style>