<script setup>
  import Header from '../header-blog-detail.vue';
  import Footer from '../footer-main.vue';
  import BaseLayout from '../layout/base-layout.vue';
</script>

<template>
  <BaseLayout>
    <template v-slot:header>
      <Header class="fixed-navbar"></Header>
    </template>
    <div
      class="d-flex flex-column justify-center align-center content-width"
      style="width: 80%; margin: 0 auto; padding-bottom: 100px"
    >
      <div class="d-flex flex-column flex-grow-1 ga-12 margin-top">
        <div class="d-flex flex-column ga-5 fixed-topbar">
          <slot name="topBar"></slot>
        </div>
        <div class="d-flex flex-grow-1 ga-5 flex-column-layout">
          <div class="d-flex w-auto fixed-leftbar">
            <slot name="leftBar"></slot>
          </div>
          <div class="d-flex flex-column flex-grow-1 ga-5">
            <div class="d-flex flex-grow-1 scrollable-content">
              <slot name="bodyContent"></slot>
            </div>
            <div class="d-flex scrollable-content">
              <slot name="bottomBar"></slot>
            </div>
          </div>
        </div>
      </div>
    </div>
    <template v-slot:footer>
      <Footer></Footer>
    </template>
  </BaseLayout>
</template>
<style scoped>
  .margin-top {
    margin-top: 100px;
  }

  @media screen and (min-width: 1281px) {
    .fixed-topbar {
      position: fixed;
      width: 80%;
      z-index: 999;
      background-color: white;
      padding-bottom: 40px;
    }

    .fixed-navbar {
      position: fixed;
      width: 100%;
      z-index: 999;
      background-color: white;
    }

    .fixed-leftbar {
      position: fixed;
      top: 250px;
    }

    .scrollable-content {
      margin-top: 150px;
      margin-left: 200px;
    }
  }

  /* Adjust size for a 1280px screen */
  @media screen and (max-width: 1280px) {
    .fixed-topbar {
      position: fixed;
      width: 80%;
      z-index: 999;
      background-color: white;
      padding-bottom: 40px;
    }

    .fixed-navbar {
      position: fixed;
      width: 100%;
      z-index: 999;
      background-color: white;
    }

    .fixed-leftbar {
      position: fixed;
      top: 300px;
    }

    .scrollable-content {
      margin-top: 200px;
      margin-left: 200px;
    }
  }

  /* Further adjustments for smaller screens */
  @media screen and (max-width: 768px) {
    .flex-column-layout {
      flex-direction: column;
    }

    .content-width {
      width: 90% !important;
    }

    /* DISABLING POSITION FIXED */

    .fixed-topbar {
      position: unset;
      width: unset;
      z-index: unset;
      background-color: unset;
      padding-bottom: unset;
    }

    .fixed-navbar {
      position: unset;
      width: unset;
      z-index: unset;
      background-color: unset;
    }

    .fixed-leftbar {
      position: unset;
      top: unset;
    }

    .scrollable-content {
      margin-top: unset;
      margin-left: unset;
    }

    .margin-top {
      margin-top: unset;
    }
  }

  @media screen and (max-width: 480px) {
  }
</style>
