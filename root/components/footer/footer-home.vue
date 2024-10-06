<script setup>
  import Footer from '../footer-main.vue';
</script>

<template>
  <Footer>
    <template v-slot:footer-head>
      <div class="footer-head" style="width: 100%">
        <div
          class="d-flex schedule-learn-container ready-to-simplify-bg"
          style="width: 100%"
        >
          <div
            class="d-flex flex-column ga-8 pt-15 pl-12 schedule-learn"
            style="flex: 1"
          >
            <div class="d-flex flex-column ga-5">
              <div class="schedule-footer">
                Ready to Simplify Your Cloud Management?
              </div>
              <div class="learn-about-footer">
                Experience how our platform simplifies cloud management. Book a
                live demo with our experts today!
              </div>
            </div>
            <div class="d-flex ga-5 scedule-demo-btn">

              <v-btn
                density="default"
                href="http://172.17.18.33:4202/contact-us.html"
                class="elevation-0 schedule-btn"
              >
                <span style="margin-right: 5px">Schedule a Call</span>
                <svg
                xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                >
                <path
                    d="M12.6536 7.16751C12.6314 7.22118 12.5994 7.26954 12.5592 7.30979L8.47585 11.3931C8.39068 11.4783 8.27867 11.5214 8.16667 11.5214C8.05467 11.5214 7.94265 11.4789 7.85748 11.3931C7.68657 11.2222 7.68657 10.9451 7.85748 10.7742L11.1941 7.43753H1.75C1.5085 7.43753 1.3125 7.24153 1.3125 7.00003C1.3125 6.75853 1.5085 6.56253 1.75 6.56253H11.1936L7.85691 3.22588C7.686 3.05497 7.686 2.77786 7.85691 2.60695C8.02783 2.43603 8.30493 2.43603 8.47585 2.60695L12.5592 6.69028C12.5994 6.73053 12.6314 6.77889 12.6536 6.83255C12.6979 6.93989 12.6979 7.06018 12.6536 7.16751Z"
                    fill="white"
                  />
                </svg>
              </v-btn>
            

              <v-btn
                density="default"
                href="/book-a-demo"
                class="elevation-0 demo-btn"
              >
                <span style="margin-right: 5px">Book a Demo</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="14"
                  viewBox="0 0 15 14"
                  fill="none"
                >
                  <path
                    d="M13.1536 7.16751C13.1314 7.22118 13.0994 7.26954 13.0592 7.30979L8.97585 11.3931C8.89068 11.4783 8.77867 11.5214 8.66667 11.5214C8.55467 11.5214 8.44265 11.4789 8.35748 11.3931C8.18657 11.2222 8.18657 10.9451 8.35748 10.7742L11.6941 7.43753H2.25C2.0085 7.43753 1.8125 7.24153 1.8125 7.00003C1.8125 6.75853 2.0085 6.56253 2.25 6.56253H11.6936L8.35691 3.22588C8.186 3.05497 8.186 2.77786 8.35691 2.60695C8.52783 2.43603 8.80493 2.43603 8.97585 2.60695L13.0592 6.69028C13.0994 6.73053 13.1314 6.77889 13.1536 6.83255C13.1979 6.93989 13.1979 7.06018 13.1536 7.16751Z"
                    fill="white"
                  />
                </svg>
              </v-btn>
            </div>
          </div>
          <div class="d-flex justify-center align-center" style="flex: 1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="147"
              height="150"
              viewBox="0 0 147 150"
              fill="none"
            >
              <g clip-path="url(#clip0_4972_13208)">
                <path
                  d="M124.129 136.246H48.7326C37.2612 136.246 27.9639 127.034 27.9639 115.667V34.3124C27.9639 22.9457 37.2612 13.7332 48.7326 13.7332H124.129C135.6 13.7332 144.898 22.9457 144.898 34.3124V115.667C144.898 127.034 135.6 136.246 124.129 136.246Z"
                  fill="#FEFFFF"
                  stroke="#FC6200"
                  stroke-width="3"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M81.54 50.3333H118.507"
                  stroke="#FC6200"
                  stroke-width="3"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M81.54 74.8792H118.507"
                  stroke="#FC6200"
                  stroke-width="3"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M81.54 99.4209H118.507"
                  stroke="#FC6200"
                  stroke-width="3"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M39.2583 67.9332V82.0666C39.2583 86.2541 42.2691 89.7 46.3691 90.7042C59.2785 93.8625 68.8408 105.425 68.8408 119.163V119.196C68.8408 127.279 65.5315 134.604 60.1784 139.913C50.7717 149.242 36.0919 150.184 24.3683 143.946C11.1308 136.909 2.10254 122.833 2.10254 106.642V43.3914C2.10254 27.1747 11.135 13.0955 24.3683 6.05379C36.0919 -0.183741 50.7717 0.757927 60.1784 10.0871C65.5315 15.3955 68.8408 22.7247 68.8408 30.8039V30.8372C68.8408 44.5748 59.2785 56.1373 46.3691 59.2957C42.2691 60.2999 39.2583 63.7457 39.2583 67.9332Z"
                  fill="white"
                  stroke="#111A4A"
                  stroke-width="3"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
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
    </template>
  </Footer>
</template>

<style scoped>
  .footer-head {
    display: flex;
    width: 100%;
    height: 400px;
    flex-shrink: 0;
    border-radius: 30px;
    background: #fff;
  }

  .schedule-footer {
    color: #111a4a;
    font-family: 'General Sans Medium';
    font-size: 40px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
  }

  .learn-about-footer {
    color: #3f3e3e;
    font-family: Inter;
    font-size: 24px;
    font-style: normal;
    font-weight: 400;
    line-height: 35px;
  }

  .schedule-btn {
    width: 197px;
    height: 56px;
    color: #fff;
    font-family: 'General Sans';
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 24px;
    letter-spacing: -0.16px;
    border-radius: 6px;
    background: var(--Color-3, #fc6200);
    text-transform: unset !important;
  }

  .demo-btn {
    width: 197px;
    height: 56px;
    color: #fff;
    font-family: 'General Sans';
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 24px;
    letter-spacing: -0.16px;
    border-radius: 6px;
    background: #2a335d;
    text-transform: unset !important;
    text-decoration: none;
  }

  .demo-btn:hover {
    color: #fff;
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
  }

  /* Further adjustments for smaller screens */
  @media screen and (max-width: 768px) {
    .footer-head {
      height: auto;
      padding-bottom: 50px;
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
  }

  @media screen and (max-width: 480px) {
  }
</style>
