<script setup>
  import NavBar from './nav-bar.vue';
  import HeroBlogDetail from './hero-blog-detail.vue';
</script>

<template>
  <div class="container">
    <NavBar></NavBar>
    <HeroBlogDetail></HeroBlogDetail>
  </div>
</template>

<style scoped> 
  .container {
    display: flex;
    flex-direction: column;
    background: url('/images/hero-pricing-bg.png') no-repeat;
    background-size: cover;
    background-position: 50% 75%;
  }

  /* Adjust size for a 1280px screen */
  @media screen and (max-width: 1280px) {
  }

  /* Further adjustments for smaller screens */
  @media screen and (max-width: 768px) {
  }

  @media screen and (max-width: 480px) {
  }
</style>
