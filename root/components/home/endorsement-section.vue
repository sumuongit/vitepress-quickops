<script setup>
  import { ref, computed, onMounted, onUnmounted } from 'vue';

  // Default to the first icon being active
  const activeIcon = ref(1);

  // Reactive property to hold the image path
  const imagePath = ref('/images/multi-cluster-management.png');

  // Function to update the image based on the clicked icon
  const updateImage = (newPath, iconNumber) => {
    activeIcon.value = iconNumber;
    imagePath.value = newPath;
  };

  const fullTextMulticluster =
    'Simplify Kubernetes cluster management and reduce DevOps workload by up to 30% with dynamic real-time monitoring and vivid metric visualizations.';
  const shortTextMulticluster = 'Simplify Kubernetes cluster management and';

  const fullTextOneclick =
    'Deploy, scale, manage, and update your application with one click, boosting team productivity by up to 67%.';
  const shortTextOneclick =
    'Deploy, scale, manage, and update your application';

  const fullTextApplication =
    'Effortlessly manage your entire application lifecycle—from deployment to security and monitoring—through a single, intuitive dashboard.';
  const shortTextApplication =
    'Effortlessly manage your entire application lifecycle';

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

  const windowWidth = ref(
    typeof window !== 'undefined' ? window.innerWidth : 0
  );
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
  <div class="d-flex flex-column" style="background-color: #FFF;">
    <div class="d-flex justify-center" style="padding-top: 50px">
      <div class="d-flex wrapper" data-aos="fade-up" data-aos-delay="100">
        <div
          class="d-flex flex-column ga-5 driving-digital-container"
          style="width: 90%"
        >
          <div class="d-flex ga-1 align-center">
            <div class="little-bar"></div>
            <div class="endorse">Endorsed by Leading Authorities</div>
            <div>⚡️</div>
          </div>
          <div class="work-with-environment pb-10">
            Driving Digital Transformation Across Key Industries
          </div>
          <div class="d-flex work-environment">
            <div class="d-flex flex-fill">
              <div
                class="d-flex flex-column flex-fill justify-center align-center ga-5"
              >
                <img src="/images/startup.png" alt="" />
                <span>Startup</span>
              </div>
              <div
                class="d-flex flex-column flex-fill justify-center align-center ga-5"
              >
                <img src="/images/cloud.png" alt="" />
                <span>Financial Institution</span>
              </div>
            </div>
            <div class="d-flex flex-fill">
              <div
                class="d-flex flex-column flex-fill justify-center align-center ga-5"
              >
                <img src="/images/enterprise.png" alt="" />
                <span>Enterprises</span>
              </div>
              <div
                class="d-flex flex-column flex-fill justify-center align-center ga-5"
              >
                <img src="/images/office.png" alt="" />
                <span>Government Entities</span>
              </div>
            </div>
          </div>
        </div>
        <div
          class="d-flex justify-end align-end cloud-server"
          style="width: 10%"
        >
          <img src="/images/cloud-server.png" alt="" />
        </div>
      </div>
    </div>
    <div class="container">
      <div class="content-body">
        <div
          class="d-flex flex-column justify-center align-center ga-5"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <div>
            <v-btn density="default" class="elevation-0 meet-quickOps-btn"
              >Meet QuickOps</v-btn
            >
          </div>
          <div class="transforming-cloud">
            Transforming Cloud Infrastructure for the Future
          </div>
        </div>
        <div
          class="d-flex ga-16 oneClick-app-multiCluster"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <div
            class="feature-container"
            @click="updateImage('/images/multi-cluster-management.png', 1)"
          >
            <div class="d-flex justify-center align-start ga-5">
              <div class="outer-circle">
                <div
                  class="inner-circle"
                  :class="{ 'active-icon': activeIcon === 1 }"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="40"
                    height="40"
                    viewBox="0 0 41 40"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_4942_543)">
                      <path
                        d="M4.42578 32.4184V30.6161C4.42578 29.4868 5.34116 28.5714 6.47042 28.5714H34.3118C35.4411 28.5714 36.3565 29.4868 36.3565 30.6161V32.4184"
                        stroke="black"
                        stroke-width="0.96"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M20.4102 25.3225V32.4184"
                        stroke="black"
                        stroke-width="0.96"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M27.7752 0.490059C23.5582 0.394771 19.8145 2.40698 17.5033 5.54237C16.5666 6.81355 15.0978 7.58295 13.5184 7.58295H9.66025C4.93639 7.58295 0.810606 11.1482 0.505481 15.8629C0.170958 21.0287 4.26227 25.3228 9.35614 25.3228H27.4873C34.5173 25.3228 40.1839 19.4798 39.895 12.3859C39.6315 5.92859 34.2365 0.637046 27.7752 0.490059Z"
                        fill="white"
                        stroke="#FC6200"
                        stroke-width="0.96"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M6.34987 32.4185H2.50286C1.60573 32.4185 0.878906 33.1453 0.878906 34.0424V37.8894C0.878906 38.7866 1.60573 39.5134 2.50286 39.5134H6.34987C7.247 39.5134 7.97383 38.7866 7.97383 37.8894V34.0424C7.97383 33.1453 7.247 32.4185 6.34987 32.4185Z"
                        fill="white"
                        stroke="black"
                        stroke-width="0.96"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M38.2815 32.4185H34.4345C33.5374 32.4185 32.8105 33.1453 32.8105 34.0424V37.8894C32.8105 38.7866 33.5374 39.5134 34.4345 39.5134H38.2815C39.1786 39.5134 39.9055 38.7866 39.9055 37.8894V34.0424C39.9055 33.1453 39.1786 32.4185 38.2815 32.4185Z"
                        fill="white"
                        stroke="black"
                        stroke-width="0.96"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M27.6374 32.4185H13.1454C12.2483 32.4185 11.5215 33.1453 11.5215 34.0424V37.8894C11.5215 38.7866 12.2483 39.5134 13.1454 39.5134H27.6364C28.5335 39.5134 29.2603 38.7866 29.2603 37.8894V34.0424C29.2613 33.1453 28.5345 32.4185 27.6374 32.4185Z"
                        fill="white"
                        stroke="black"
                        stroke-width="0.96"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M18.6172 35.9663H22.1652"
                        stroke="#FC6200"
                        stroke-width="0.96"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_4942_543">
                        <rect width="40.3924" height="40" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
              </div>
              <div class="d-flex flex-column ga-2">
                <div class="number">01</div>
                <div
                  class="title"
                  :class="
                    activeIcon === 1
                      ? 'active-icon-title'
                      : 'inactive-icon-title'
                  "
                >
                  Multi-Cluster Management
                </div>
                <div class="description">
                  {{
                    isExpandedMulticluster
                      ? fullTextMulticluster
                      : shortTextMulticluster
                  }}
                  <span @click.prevent="toggleTextMulticluster" class="more">
                    {{ isExpandedMulticluster ? 'less' : 'more' }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!--FOR MOBILE-->
          <div
            v-if="activeIcon === 1 && isMobile"
            class="d-flex justify-center"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <div class="multi-cluster-image-outer-border">
              <img
                :src="imagePath"
                alt="multi-cluster-management"
                class="multi-cluster-image-inner-border"
              />
            </div>
          </div>

          <div
            class="feature-container"
            @click="updateImage('/images/one-click-everything.png', 2)"
          >
            <div class="d-flex justify-center align-start ga-5">
              <div class="outer-circle">
                <div
                  class="inner-circle"
                  :class="{ 'active-icon': activeIcon === 2 }"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="40"
                    height="40"
                    viewBox="0 0 33 40"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_4961_9275)">
                      <path
                        d="M31.8561 14.196C31.8561 17.7207 28.9923 20.5845 25.4678 20.5845H6.86244V20.5753C3.37452 20.5385 0.556641 17.6931 0.556641 14.196C0.556641 10.6715 3.42042 7.8077 6.94509 7.8077C7.67019 7.8077 8.35855 7.92698 9.01027 8.15651C9.00112 8.03723 9.00111 7.9271 9.00111 7.8077C9.00111 3.80577 12.2503 0.556427 16.2614 0.556427C20.2634 0.556427 23.5127 3.80566 23.5127 7.8077C23.5127 7.90867 23.5127 8.0188 23.5035 8.11976C24.1185 7.91783 24.7794 7.8077 25.4678 7.8077C28.9923 7.80758 31.8561 10.6714 31.8561 14.196Z"
                        fill="white"
                        stroke="black"
                        stroke-width="0.96"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M24.7834 32.4883H7.62809C6.02127 32.4883 4.71875 33.7908 4.71875 35.3977V36.5344C4.71875 38.1412 6.02127 39.4437 7.62809 39.4437H24.7834C26.3903 39.4437 27.6928 38.1412 27.6928 36.5344V35.3977C27.6928 33.7909 26.3903 32.4883 24.7834 32.4883Z"
                        fill="white"
                        stroke="#FC6200"
                        stroke-width="0.96"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M10.125 35.9658H11.8506"
                        stroke="#FC6200"
                        stroke-width="0.96"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M20.5596 35.966H22.2852"
                        stroke="#FC6200"
                        stroke-width="0.96"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M24.7834 25.3269H7.62809C6.02127 25.3269 4.71875 26.6294 4.71875 28.2362V29.373C4.71875 30.9798 6.02127 32.2823 7.62809 32.2823H24.7834C26.3903 32.2823 27.6928 30.9798 27.6928 29.373V28.2362C27.6928 26.6294 26.3903 25.3269 24.7834 25.3269Z"
                        fill="white"
                        stroke="#FC6200"
                        stroke-width="0.96"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M10.125 28.8047H11.8506"
                        stroke="#FC6200"
                        stroke-width="0.96"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M20.5596 28.8046H22.2852"
                        stroke="#FC6200"
                        stroke-width="0.96"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M21.7501 16.2117L17.1786 11.4654C16.5536 10.8166 15.5094 10.8338 14.9063 11.5031L10.629 16.2493C9.72849 17.2485 10.4376 18.8421 11.7827 18.8421H13.4393V23.1616C13.4393 24.2155 14.2936 25.0698 15.3474 25.0698H17.0668C18.1207 25.0698 18.9749 24.2155 18.9749 23.1616V18.8421H20.6315C22.0011 18.8421 22.7003 17.1982 21.7501 16.2117Z"
                        fill="white"
                        stroke="#FC6200"
                        stroke-width="0.96"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_4961_9275">
                        <rect width="32.4123" height="40" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
              </div>
              <div class="d-flex flex-column ga-2">
                <div class="number">02</div>
                <div
                  class="title"
                  :class="
                    activeIcon === 2
                      ? 'active-icon-title'
                      : 'inactive-icon-title'
                  "
                >
                  One-Click Everything
                </div>
                <div class="description">
                  {{
                    isExpandedOneclick ? fullTextOneclick : shortTextOneclick
                  }}
                  <span @click.prevent="toggleTextOneclick" class="more">
                    {{ isExpandedOneclick ? 'less' : 'more' }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!--FOR MOBILE-->
          <div
            v-if="activeIcon === 2 && isMobile"
            class="d-flex justify-center"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <div class="multi-cluster-image-outer-border">
              <img
                :src="imagePath"
                alt="multi-cluster-management"
                class="multi-cluster-image-inner-border"
              />
            </div>
          </div>

          <div
            class="feature-container"
            @click="updateImage('/images/application-management.png', 3)"
          >
            <div class="d-flex justify-center align-start ga-5">
              <div class="outer-circle">
                <div
                  class="inner-circle"
                  :class="{ 'active-icon': activeIcon === 3 }"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="40"
                    height="40"
                    viewBox="0 0 42 40"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_4961_9309)">
                      <path
                        d="M40.865 14.5191C40.865 7.06607 35.048 0.685069 27.597 0.504069C22.096 0.371069 17.327 3.51107 15.062 8.10707C13.75 7.50007 12.294 7.15107 10.753 7.15107C5.27504 7.15107 0.811037 11.4391 0.503037 16.8391L0.500038 17.7891C0.485038 23.2641 4.91904 27.7101 10.393 27.7101H29.027C35.564 27.7101 40.864 22.4111 40.864 15.8731L40.865 14.5191Z"
                        fill="white"
                        stroke="#FC6200"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M17.477 37.8421H8.73602C6.33802 37.8421 4.39502 35.8981 4.39502 33.5011V23.5011C4.39502 21.1031 6.33902 19.1601 8.73602 19.1601H17.477C19.875 19.1601 21.818 21.1041 21.818 23.5011V33.5011C21.819 35.8991 19.875 37.8421 17.477 37.8421Z"
                        fill="white"
                        stroke="black"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M4.396 27.7101H21.819"
                        stroke="black"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M8.95801 23.4211H9.73401"
                        stroke="black"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M8.95801 32.5101H9.73401"
                        stroke="black"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M21.4399 14.3501C21.4399 11.5631 23.6989 9.30507 26.4849 9.30507C29.2719 9.30507 31.5299 11.5641 31.5299 14.3501"
                        stroke="#FC6200"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M19.7578 11.2041L21.4398 14.3501L24.5858 12.6671"
                        stroke="#FC6200"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M33.0171 30.9511C34.5271 33.2931 33.8521 36.4161 31.5101 37.9251C29.1681 39.4351 26.0451 38.7601 24.5361 36.4181"
                        stroke="#FC6200"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M36.1362 32.6831L33.0172 30.9511L31.2852 34.0701"
                        stroke="#FC6200"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_4961_9309">
                        <rect width="41.365" height="39.2305" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
              </div>
              <div class="d-flex flex-column ga-2">
                <div class="number">03</div>
                <div
                  class="title"
                  :class="
                    activeIcon === 3
                      ? 'active-icon-title'
                      : 'inactive-icon-title'
                  "
                >
                  Application Management
                </div>
                <div class="description">
                  {{
                    isExpandedApplication
                      ? fullTextApplication
                      : shortTextApplication
                  }}
                  <span @click.prevent="toggleTextApplication" class="more">
                    {{ isExpandedApplication ? 'less' : 'more' }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!--FOR MOBILE-->
          <div
            v-if="activeIcon === 3 && isMobile"
            class="d-flex justify-center"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <div class="multi-cluster-image-outer-border">
              <img
                :src="imagePath"
                alt="multi-cluster-management"
                class="multi-cluster-image-inner-border"
              />
            </div>
          </div>
        </div>
        <div
          v-if="!isMobile"
          class="d-flex justify-center"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <div class="multi-cluster-image-outer-border">
            <img
              :src="imagePath"
              alt="multi-cluster-management"
              class="multi-cluster-image-inner-border"
            />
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
    background: url('/images/endorsement-bg.png');
    background-size: cover;
    background-position: 50% 50%;
    background-repeat: no-repeat;
  }

  .content-body {
    display: flex;
    flex-direction: column;
    width: 80%;
    gap: 50px;
    padding: 100px 0 100px 0;
  }

  .wrapper {
    width: 80%;
  }

  .little-bar {
    width: 10px;
    height: 16px;
    border-radius: 1px;
    background: var(
      --gradiant,
      linear-gradient(180deg, #fc6200 0%, #d24121 100%)
    );
  }

  .endorse {
    color: var(--Black, #000);
    font-family: 'General Sans';
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
  }

  .work-with-environment {
    color: #000009;
    font-family: 'General Sans';
    font-size: 36px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    width: 50%;
  }

  .meet-quickOps-btn {
    height: 21px;
    color: #fff;
    font-family: 'General Sans';
    font-size: 13px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    letter-spacing: -0.13px;
    border-radius: 4px;
    background: var(
      --gradiant,
      linear-gradient(180deg, #fc6200 0%, #d24121 100%)
    );
    text-transform: unset !important;
  }

  .transforming-cloud {
    color: #1f2937;
    text-align: center;
    font-family: 'General Sans';
    font-size: 36px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
  }

  .outer-circle {
    border-radius: 100%;
    background-color: #f3f8fc;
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
    fill: #fc6200;
    stroke: #fff;
    transition: all 0.5s ease;
  }

  .active-icon {
    background-color: #fc6200;
  }

  .active-icon-title {
    background: linear-gradient(90deg, #000 0.75%, #fc6200 27.7%);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .feature-container {
    flex: 1 1;
  }

  .feature-container:has(.inner-circle:hover) .inactive-icon-title {
    cursor: pointer;
    background: linear-gradient(90deg, #000 0.75%, #fc6200 27.7%);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .active-icon svg path {
    fill: #fff;
    stroke: #fc6200;
  }

  .number {
    color: #8496ad;
    font-family: 'General Sans';
    font-size: 18px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
  }

  .title {
    color: var(--Black, #000);
    font-family: 'General Sans Medium';
    font-size: 24px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
  }

  .description {
    color: var(--Black, #000);
    font-family: 'General Sans';
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 24px;
  }

  span.more:hover {
    cursor: pointer;
  }

  span.more {
    color: var(--Color-3, #fc6200);
    font-family: 'General Sans';
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 24px;
    text-decoration-line: underline;
  }

  span.more:visited {
    color: var(--Color-3, #fc6200);
  }

  .multi-cluster-image-outer-border {
    border-radius: 15px;
    border: 1px solid #b4c6d9;
    background: rgba(238, 244, 250, 0.42);
    padding: 10px;
  }

  .multi-cluster-image-inner-border {
    border-radius: 11px;
    border: 6px solid #c9e1e3;
    background: #fff;
  }

  .work-environment span {
    font-size: 24px;
    color: #000;
  }

  /* Adjust size for a 1280px screen */
  @media screen and (max-width: 1280px) {
  }

  /* Further adjustments for smaller screens */
  @media screen and (max-width: 768px) {
    .content-body {
      width: 90%;
    }

    .wrapper {
      width: 90%;
    }

    .work-environment {
      flex-direction: column;
      gap: 75px;
    }

    .oneClick-app-multiCluster {
      flex-direction: column;
    }

    .transforming-cloud {
      font-size: 26px;
    }

    .cloud-server {
      display: none !important;
    }

    .driving-digital-container {
      width: 100% !important;
    }

    .work-with-environment {
      width: 100%;
    }

    .work-environment span {
      font-size: 20px;
    }
  }

  @media screen and (max-width: 480px) {
    /* .work-environment {
        flex-direction: column;       
        gap: 75px;
    }

    .oneClick-app-multiCluster {
        flex-direction: column;
    } */
  }
</style>
