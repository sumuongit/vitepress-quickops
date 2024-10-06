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
            class="d-flex flex-column justify-center align-center ga-8 schedule-learns"
            style="flex: 1"
          >
            <div class="d-flex flex-column ga-5">
              <div class="schedule-footer">
                Make extraordinary
                <span class="achievable">achievable</span> with QuickOps
              </div>
            </div>
            <div class="d-flex ga-5 scedule-demo-btn">
              <!-- <v-btn density="default" class="elevation-0 schedule-btn">
                <span style="margin-right: 5px">Get Started</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="25"
                  height="24"
                  viewBox="0 0 25 24"
                  fill="none"
                >
                  <path
                    d="M12.3848 2C6.86177 2 2.38477 6.477 2.38477 12C2.38477 17.523 6.86177 22 12.3848 22C17.9078 22 22.3848 17.523 22.3848 12C22.3848 6.477 17.9078 2 12.3848 2ZM16.1348 13C16.1348 13.414 15.7988 13.75 15.3848 13.75C14.9708 13.75 14.6348 13.414 14.6348 13V10.811L9.91479 15.531C9.7688 15.677 9.57677 15.751 9.38477 15.751C9.19277 15.751 9.00074 15.678 8.85474 15.531C8.56174 15.238 8.56174 14.763 8.85474 14.47L13.5747 9.75H11.3848C10.9708 9.75 10.6348 9.414 10.6348 9C10.6348 8.586 10.9708 8.25 11.3848 8.25H15.3848C15.4828 8.25 15.5799 8.27011 15.6719 8.30811C15.8549 8.38411 16.0009 8.53011 16.0779 8.71411C16.1159 8.80611 16.1357 8.90298 16.1357 9.00098V13H16.1348Z"
                    fill="white"
                  />
                </svg>
              </v-btn> -->

              <v-btn
                density="default"
                href="http://172.17.18.33:4202/contact-us.html"
                class="elevation-0 schedule-btn"
              >
                <span style="margin-right: 5px">Get Started</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="14"
                  viewBox="0 0 25 24"
                  fill="none"
                >
                <path
                    d="M12.3848 2C6.86177 2 2.38477 6.477 2.38477 12C2.38477 17.523 6.86177 22 12.3848 22C17.9078 22 22.3848 17.523 22.3848 12C22.3848 6.477 17.9078 2 12.3848 2ZM16.1348 13C16.1348 13.414 15.7988 13.75 15.3848 13.75C14.9708 13.75 14.6348 13.414 14.6348 13V10.811L9.91479 15.531C9.7688 15.677 9.57677 15.751 9.38477 15.751C9.19277 15.751 9.00074 15.678 8.85474 15.531C8.56174 15.238 8.56174 14.763 8.85474 14.47L13.5747 9.75H11.3848C10.9708 9.75 10.6348 9.414 10.6348 9C10.6348 8.586 10.9708 8.25 11.3848 8.25H15.3848C15.4828 8.25 15.5799 8.27011 15.6719 8.30811C15.8549 8.38411 16.0009 8.53011 16.0779 8.71411C16.1159 8.80611 16.1357 8.90298 16.1357 9.00098V13H16.1348Z"
                    fill="white"
                  />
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
    text-align: center;
    font-family: Inter;
    font-size: 30px;
    font-style: normal;
    font-weight: 700;
    line-height: 30px;
  }

  .achievable {
    color: var(--Color-3, #fc6200);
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
