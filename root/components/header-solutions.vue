<script setup>
  import NavBar from './nav-bar.vue';
  import HeroSolutions from './hero-solutions.vue';
</script>

<template>
  <div class="container">
    <NavBar></NavBar>
    <HeroSolutions></HeroSolutions>
  </div>
</template>

<style scoped>
  .container {
    display: flex;
    flex-direction: column;
    gap: 30px;
    background: url('/images/hero-pricing-bg.png') no-repeat;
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
