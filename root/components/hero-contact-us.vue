<script setup></script>

<template>
  <div class="hero">
    <div class="d-flex flex-column justify-center align-center ga-5">
      <div
        class="d-flex justify-center align-center ga-1 pa-2"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <v-btn density="default" class="elevation-0 hero-featured"
          >Contact Us
        </v-btn>
      </div>
      <div class="d-flex flex-column" data-aos="fade-up" data-aos-delay="200">
        <div class="hero-title">Unlock Early Access to QuickOps</div>
      </div>
      <div class="hero-sub-title" data-aos="fade-up" data-aos-delay="300">
        Get priority access to QuickOps' powerful infrastructure tools. Join our waiting list today, and be the first to know when space opens up!
      </div>
      <div class="d-flex" style="margin-top: -100px"></div>
    </div>
  </div>
</template>

<style scoped>
  .hero {
    position: relative;
    min-height: 350px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .hero-featured {
    cursor: default;
    color: #fff;
    font-family: 'General Sans';
    font-size: 13px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    letter-spacing: -0.13px;
    height: 21px;
    border-radius: 4px;
    background: var(
      --gradiant,
      linear-gradient(180deg, #fc6200 0%, #d24121 100%)
    );
    text-transform: unset !important;
  }

  .hero-title {
    color: #1f2937;
    text-align: center;
    font-family: 'General Sans';
    font-size: 36px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
  }

  .hero-sub-title {
    color: #3f3e3e;
    text-align: center;
    font-family: Inter;
    font-size: 18px;
    font-style: normal;
    font-weight: 400;
    line-height: 30px;
  }

  /* Adjust size for a 1280px screen */
  @media screen and (max-width: 1280px) {
  }

  /* Further adjustments for smaller screens */
  @media screen and (max-width: 768px) {
    .hero {
      padding: 20px;
    }
  }

  @media screen and (max-width: 480px) {
  }
</style>
