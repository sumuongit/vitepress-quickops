<script setup>
const navigateToProducts = () => {
    window.location.href = '/';
};

const navigateToServices = () => {
    window.location.href = '/';
};

const navigateToCareer = () => {
    window.location.href = '/';
};

const navigateToContactUs = () => {
    window.location.href = '/';
};
</script>

<template>
    <v-container class="container">
        <div class="d-flex flex-column content">
            <div class="footer-head" style="width: 100%;">
                <div class="d-flex schedule-learn-container ready-to-simplify-bg" style="width: 100%;">
                    <div class="d-flex flex-column ga-8 pt-15 pl-12 schedule-learn" style="flex: 1;">
                        <div class="d-flex flex-column ga-5">
                            <div class="schedule-footer">
                                Ready to Simplify Your Cloud Management?
                            </div>
                            <div class="learn-about-footer">
                                Experience how our platform simplifies cloud management. Book a live demo with our experts today!
                            </div>
                        </div>
                        <div class="d-flex ga-5 scedule-demo-btn">
                            <v-btn density="default" class="elevation-0 schedule-btn">
                                <span style="margin-right: 5px;">Schedule a Call</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14"
                                    fill="none">
                                    <path
                                        d="M12.6536 7.16751C12.6314 7.22118 12.5994 7.26954 12.5592 7.30979L8.47585 11.3931C8.39068 11.4783 8.27867 11.5214 8.16667 11.5214C8.05467 11.5214 7.94265 11.4789 7.85748 11.3931C7.68657 11.2222 7.68657 10.9451 7.85748 10.7742L11.1941 7.43753H1.75C1.5085 7.43753 1.3125 7.24153 1.3125 7.00003C1.3125 6.75853 1.5085 6.56253 1.75 6.56253H11.1936L7.85691 3.22588C7.686 3.05497 7.686 2.77786 7.85691 2.60695C8.02783 2.43603 8.30493 2.43603 8.47585 2.60695L12.5592 6.69028C12.5994 6.73053 12.6314 6.77889 12.6536 6.83255C12.6979 6.93989 12.6979 7.06018 12.6536 7.16751Z"
                                        fill="white" />
                                </svg>
                            </v-btn>

                            <v-btn density="default" class="elevation-0 demo-btn">
                                <span style="margin-right: 5px;">Book a Demo</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="14" viewBox="0 0 15 14"
                                    fill="none">
                                    <path
                                        d="M13.1536 7.16751C13.1314 7.22118 13.0994 7.26954 13.0592 7.30979L8.97585 11.3931C8.89068 11.4783 8.77867 11.5214 8.66667 11.5214C8.55467 11.5214 8.44265 11.4789 8.35748 11.3931C8.18657 11.2222 8.18657 10.9451 8.35748 10.7742L11.6941 7.43753H2.25C2.0085 7.43753 1.8125 7.24153 1.8125 7.00003C1.8125 6.75853 2.0085 6.56253 2.25 6.56253H11.6936L8.35691 3.22588C8.186 3.05497 8.186 2.77786 8.35691 2.60695C8.52783 2.43603 8.80493 2.43603 8.97585 2.60695L13.0592 6.69028C13.0994 6.73053 13.1314 6.77889 13.1536 6.83255C13.1979 6.93989 13.1979 7.06018 13.1536 7.16751Z"
                                        fill="white" />
                                </svg>
                            </v-btn>
                        </div>
                    </div>
                    <div class="d-flex justify-center align-center" style="flex: 1;">
                        <svg xmlns="http://www.w3.org/2000/svg" width="147" height="150" viewBox="0 0 147 150"
                            fill="none">
                            <g clip-path="url(#clip0_4972_13208)">
                                <path
                                    d="M124.129 136.246H48.7326C37.2612 136.246 27.9639 127.034 27.9639 115.667V34.3124C27.9639 22.9457 37.2612 13.7332 48.7326 13.7332H124.129C135.6 13.7332 144.898 22.9457 144.898 34.3124V115.667C144.898 127.034 135.6 136.246 124.129 136.246Z"
                                    fill="#FEFFFF" stroke="#FC6200" stroke-width="3" stroke-miterlimit="10"
                                    stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M81.54 50.3333H118.507" stroke="#FC6200" stroke-width="3"
                                    stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M81.54 74.8792H118.507" stroke="#FC6200" stroke-width="3"
                                    stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M81.54 99.4209H118.507" stroke="#FC6200" stroke-width="3"
                                    stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                <path
                                    d="M39.2583 67.9332V82.0666C39.2583 86.2541 42.2691 89.7 46.3691 90.7042C59.2785 93.8625 68.8408 105.425 68.8408 119.163V119.196C68.8408 127.279 65.5315 134.604 60.1784 139.913C50.7717 149.242 36.0919 150.184 24.3683 143.946C11.1308 136.909 2.10254 122.833 2.10254 106.642V43.3914C2.10254 27.1747 11.135 13.0955 24.3683 6.05379C36.0919 -0.183741 50.7717 0.757927 60.1784 10.0871C65.5315 15.3955 68.8408 22.7247 68.8408 30.8039V30.8372C68.8408 44.5748 59.2785 56.1373 46.3691 59.2957C42.2691 60.2999 39.2583 63.7457 39.2583 67.9332Z"
                                    fill="white" stroke="#111A4A" stroke-width="3" stroke-miterlimit="10"
                                    stroke-linecap="round" stroke-linejoin="round" />
                            </g>
                            <defs>
                                <clipPath id="clip0_4972_13208">
                                    <rect width="147" height="150" fill="white" />
                                </clipPath>
                            </defs>
                        </svg>
                    </div>
                </div>
            </div>
            <div class="footer-body">
                <div class="footer-body-left">
                    <div>
                        <svg width="169" height="30" viewBox="0 0 169 30" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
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
                                d="M82.2266 20.8972C82.2266 17.7883 84.9669 15.1921 88.2041 15.1921C89.9829 15.1921 91.4252 15.9133 92.4829 17.0511L90.4316 18.7979C89.8868 18.1889 89.0214 17.7883 88.172 17.7883C86.5695 17.7883 85.2233 19.1985 85.2233 20.8652C85.2233 22.5318 86.5695 24.0062 88.2041 24.0062C89.0534 24.0062 89.9348 23.5895 90.5118 22.9485L92.563 24.6793C91.4893 25.8652 90.015 26.6023 88.1881 26.6023C84.9509 26.6023 82.2426 23.9902 82.2426 20.8812L82.2266 20.8972Z"
                                fill="#FC6200" />
                            <path
                                d="M100.546 20.2889L104.744 26.3625H101.203L98.4945 22.276L97.1804 23.6863V26.3625H94.1035V11.603H97.1804V20.1446L101.235 15.4331H104.777L100.53 20.2568L100.546 20.2889Z"
                                fill="#FC6200" />
                            <path
                                d="M105.528 19.1026C105.528 15.0321 109.07 11.6187 113.237 11.6187C117.403 11.6187 120.945 15.0321 120.945 19.1026C120.945 23.1731 117.435 26.6186 113.237 26.6186C109.038 26.6186 105.528 23.1731 105.528 19.1026ZM117.74 19.1026C117.74 16.5866 115.672 14.4392 113.221 14.4392C110.769 14.4392 108.717 16.5866 108.717 19.1026C108.717 21.6186 110.785 23.782 113.221 23.782C115.656 23.782 117.74 21.6346 117.74 19.1026Z"
                                fill="#FC6200" />
                            <path
                                d="M134.696 20.898C134.696 24.2474 132.581 26.6192 129.68 26.6192C128.158 26.6192 126.891 25.9621 126.026 24.8243V30.0006H122.949V15.4654H126.026V16.9878C126.891 15.866 128.158 15.209 129.68 15.209C132.597 15.209 134.696 17.5647 134.696 20.9141V20.898ZM131.699 20.898C131.699 19.0872 130.497 17.7891 128.783 17.7891C127.292 17.7891 126.186 18.8949 126.026 20.4654V21.3147C126.202 22.9173 127.292 24.023 128.783 24.023C130.497 24.023 131.699 22.741 131.699 20.898Z"
                                fill="#FC6200" />
                            <path
                                d="M135.817 24.9677L137.148 22.8363C138.125 23.5254 139.343 24.0543 140.801 24.0543C141.619 24.0543 142.212 23.7177 142.212 23.237C142.212 22.5639 141.41 22.3556 140.289 22.0511C138.045 21.5062 136.314 20.8972 136.298 18.7338C136.282 16.6665 137.981 15.1921 140.561 15.1921C142.115 15.1921 143.67 15.737 144.872 16.5383L143.622 18.7338C142.628 18.1248 141.49 17.7562 140.561 17.7562C139.808 17.7562 139.279 18.0287 139.279 18.4133C139.279 19.0062 139.728 19.1665 141.202 19.5671C143.077 20.0479 145.176 20.6889 145.176 23.0767C145.176 25.2241 143.43 26.6023 140.737 26.6023C138.99 26.6023 137.131 26.0094 135.817 24.9517V24.9677Z"
                                fill="#FC6200" />
                            <path
                                d="M147.085 25.176C147.085 24.4549 147.694 23.7979 148.495 23.7979C149.248 23.7979 149.873 24.4549 149.873 25.176C149.873 25.9613 149.264 26.6183 148.495 26.6183C147.694 26.6183 147.085 25.9613 147.085 25.176Z"
                                fill="#FC6200" />
                            <path
                                d="M152.34 12.3716C152.34 11.7145 152.885 11.1216 153.606 11.1216C154.279 11.1216 154.856 11.7145 154.856 12.3716C154.856 13.0286 154.279 13.6376 153.606 13.6376C152.885 13.6376 152.34 13.0447 152.34 12.3716ZM152.548 15.4485H154.631V26.3619H152.548V15.4485Z"
                                fill="#FC6200" />
                            <path
                                d="M156.859 20.8972C156.859 17.7883 159.504 15.1921 162.629 15.1921C165.754 15.1921 168.35 17.7883 168.35 20.8972C168.35 24.0062 165.738 26.6183 162.629 26.6183C159.52 26.6183 156.859 24.0062 156.859 20.8972ZM166.25 20.8972C166.25 18.7819 164.584 17.019 162.629 17.019C160.673 17.019 158.959 18.7979 158.959 20.8972C158.959 22.9966 160.625 24.8075 162.629 24.8075C164.632 24.8075 166.25 23.0286 166.25 20.8972Z"
                                fill="#FC6200" />
                        </svg>
                    </div>
                    <div class="d-flex flex-column ga-2">
                        <div class="footer-head-top">Want to talk to us?</div>
                        <div class="footer-head-bottom">connect@quickops.com</div>
                    </div>
                </div>
                <div class="footer-body-right">
                    <div class="fbr-left">
                        <div class="first-column">
                            <div class="social-network">
                                <span>Linkedin</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 10 10"
                                    fill="none">
                                    <path d="M1 9L9 1" stroke="#ECECEC" stroke-width="2" />
                                    <path d="M1 1L9 1L9 9" stroke="#ECECEC" stroke-width="2" />
                                </svg>
                            </div>
                            <div class="social-network">
                                <span>Facebook</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 10 10"
                                    fill="none">
                                    <path d="M1 9L9 1" stroke="#ECECEC" stroke-width="2" />
                                    <path d="M1 1L9 1L9 9" stroke="#ECECEC" stroke-width="2" />
                                </svg>
                            </div>
                            <div class="social-network">
                                <span>Instagram</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 10 10"
                                    fill="none">
                                    <path d="M1 9L9 1" stroke="#ECECEC" stroke-width="2" />
                                    <path d="M1 1L9 1L9 9" stroke="#ECECEC" stroke-width="2" />
                                </svg>
                            </div>
                        </div>
                    </div>
                    <div class="fbr-right">
                        <div class="second-column">
                            <div @click="navigateToProducts">
                                Get a Demo
                            </div>
                            <div @click="navigateToServices">
                                Solutions
                            </div>
                            <div @click="navigateToServices">
                                Pricing
                            </div>
                        </div>
                        <div class="third-column">
                            <div @click="navigateToCareer">
                                Blog
                            </div>
                            <div @click="navigateToContactUs">
                                Contact Us
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="d-flex flex-column ga-5" style="border-top: 1px solid #333C71;">
                <div class="footer-bottom pt-5">
                    <div>© by QuickOps 2024 - All rights reserved</div>
                    <div class="d-flex ga-5 privacy-terms-pointer">
                        <div @click="navigateToCareer">Privacy Policy </div>
                        <div @click="navigateToCareer">Terms & Conditions</div>
                    </div>
                </div>
            </div>
        </div>

    </v-container>
    <div class="d-flex align-end justify-end pa-2 whatsApp">
        <a href="#" target="_blank" rel="noopener noreferrer">
            <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60" fill="none">
                <circle cx="30" cy="30" r="30" fill="#4DC247" />
                <path
                    d="M35.1702 32.2626C34.6025 32.2626 33.5098 34.3839 32.8536 34.3839C32.6826 34.3767 32.5167 34.3241 32.3729 34.2313C31.1489 33.6178 30.0776 32.9845 29.0719 32.023C28.2402 31.2355 27.323 30.0543 26.8437 29.0272C26.7776 28.93 26.7391 28.8166 26.7324 28.6992C26.7324 28.1955 28.2432 27.257 28.2432 26.4252C28.2432 26.207 27.1291 23.2356 26.9735 22.8617C26.7553 22.2941 26.6469 22.1185 26.0578 22.1185C25.7724 22.1185 25.5084 22.0529 25.249 22.0529C24.7881 22.0529 24.4402 22.2285 24.1105 22.5337C23.0605 23.518 22.5356 24.5451 22.4929 25.9888V26.1627C22.47 27.6736 23.2132 29.1798 24.0449 30.4053C25.922 33.1829 27.8693 35.6094 30.9948 37.0286C31.9348 37.4667 34.1004 38.3838 35.1488 38.3838C36.3957 38.3838 38.43 37.5979 38.9305 36.3724C39.1289 35.8688 39.3029 35.2583 39.3029 34.712C39.3029 34.6235 39.3029 34.4923 39.2571 34.3839C39.1045 34.1214 35.5426 32.2626 35.1702 32.2626ZM30.7323 43.8504C28.0662 43.8504 25.4215 43.0416 23.1902 41.5764L17.8992 43.2582L19.6268 38.1656C17.9225 35.829 17.0035 33.012 17.0018 30.1199C17.0018 22.5581 23.1673 16.3926 30.7322 16.3926C38.2971 16.3926 44.4642 22.5566 44.4642 30.1184C44.4642 37.6849 38.2987 43.8504 30.7323 43.8504ZM30.7323 13.6365C21.6367 13.6365 14.2503 21.0259 14.2503 30.1185C14.2503 33.1158 15.0591 36.0673 16.6096 38.625L13.6367 47.4795L22.7537 44.5494C30.7279 48.9516 40.761 46.0559 45.1632 38.0817C46.5091 35.6438 47.2157 32.9047 47.2173 30.12C47.2173 21.0274 39.8278 13.638 30.7322 13.638L30.7323 13.6365Z"
                    fill="white" />
            </svg>
        </a>
    </div>
</template>

<style scoped>
.container {
    display: flex;
    justify-content: center;
    background: #111A4A;
}

.content {
    gap: 80px;
    padding-top: 100px;
    width: 80%;
}

.footer-head {
    display: flex;
    width: 100%;
    height: 400px;
    flex-shrink: 0;
    border-radius: 30px;
    background: #FFF;
}

.footer-head-top {
    color: #C0C0C0;
    font-family: "General Sans";
    font-size: 30px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
}

.footer-head-bottom {
    color: #FFF;
    font-family: "General Sans";
    font-size: 40px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    letter-spacing: 1.2px;
}

.footer-body {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 400px
}

.footer-body-left {
    display: flex;
    flex-direction: column;
    gap: 50px;
}

.footer-body-right {
    display: flex;
    justify-content: space-between;
    flex: 1;
    color: #ECECEC;
    font-size: 18px;
}

.fbr-right {
    display: flex;
    gap: 150px;
}

.first-column,
.second-column,
.third-column {
    display: flex;
    flex-direction: column;
    gap: 36px;
}

.first-column div,
.second-column div,
.third-column div {
    cursor: pointer;
}

.privacy-terms-pointer div {
    cursor: pointer;
}

.social-network {
    display: flex;
    gap: 20px;
    align-items: center;
}

.footer-bottom {
    display: flex;
    color: #ECECEC;
    justify-content: space-between;
    font-family: Inter;
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 155%;
}

.schedule-footer {
    color: #111A4A;
    font-family: "General Sans";
    font-size: 40px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
}

.learn-about-footer {
    color: #3F3E3E;
    font-family: Inter;
    font-size: 24px;
    font-style: normal;
    font-weight: 400;
    line-height: 35px;
}

.schedule-btn {
    width: 197px;
    height: 56px;
    color: #FFF;
    font-family: "General Sans";
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 24px;
    letter-spacing: -0.16px;
    border-radius: 6px;
    background: var(--Color-3, #FC6200);
    text-transform: unset !important;
}

.demo-btn {
    width: 197px;
    height: 56px;
    color: #FFF;
    font-family: "General Sans";
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 24px;
    letter-spacing: -0.16px;
    border-radius: 6px;
    background: #2A335D;
    text-transform: unset !important;
}

.whatsApp {
    background: #111A4A;
}

.ready-to-simplify-bg {
    background: url('/images/ready-to-simplify-bg.png');
    background-size: cover;
    background-position: 50% 50%;
    background-repeat: no-repeat;
}

/* Adjust size for a 1280px screen */
@media screen and (max-width: 1280px) {
    .schedule-footer {
        font-size: 36px;
    }

    .footer-body {
        gap: 100px !important;
    }

    .fbr-right {
        gap: 50px !important;
    }
}

/* Further adjustments for smaller screens */
@media screen and (max-width: 768px) {
    .container {
        padding: 100px 20px 20px 20px !important;
    }

    .content {
        padding-top: 0;
        gap: 50px;
        width: 100%;
    }

    .footer-head {
        height: auto;
        padding-bottom: 50px;
    }

    .footer-head-top {
        font-size: 26px;
    }

    .footer-head-bottom {
        font-size: 28px;
    }

    .schedule-learn-container {
        flex-direction: column;
    }

    .schedule-learn {
        padding: 40px 20px 40px 20px !important;
    }

    .scedule-demo-btn {
        flex-direction: column;
        align-items: center;
    }

    .scedule-demo-btn button {
        width: 197px;
    }

    .footer-body {
        flex-direction: column;
        gap: 50px !important;
    }

    .footer-body-left {
        width: 100%;
        gap: 25px;
    }

    .footer-body-right {
        width: 100%;
        flex-direction: column;
        gap: 50px;
    }

    .fbr-right {
        justify-content: space-between;
    }

    .footer-bottom {
        flex-direction: column;
        gap: 20px;
        padding-bottom: 0px !important;
    }

    .fbr-left,
    .fbr-right {
        font-size: 20px;
    }

    .fbr-right {
        flex-direction: column;
    }
}

@media screen and (max-width: 480px) {}
</style>
