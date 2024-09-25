<script setup>
  import NavBar from './nav-bar.vue';
  import HeroCotactUs from './hero-contact-us.vue';
</script>

<template>
  <div class="wrapper">
    <div class="banner">
      <NavBar></NavBar>
      <HeroCotactUs></HeroCotactUs>
    </div>
  </div>
</template>

<style scoped>
  .wrapper {
    background-color: #fff;
  }

  .banner {
    /* display: flex;
    flex-direction: column;
    gap: 30px; */
    /* gap: 30px; */
    background: url('/images/hero-contact-us.png') no-repeat;
    background-size: cover;
    background-position: 50% 50%;
  }

  /* Adjust size for a 1280px screen */
  @media screen and (max-width: 1280px) {
  }

  /* Further adjustments for smaller screens */
  @media screen and (max-width: 768px) {
    .container {
      gap: 80px;
    }
  }

  @media screen and (max-width: 480px) {
  }
</style>
