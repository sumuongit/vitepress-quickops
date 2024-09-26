<script setup></script>

<template>
  <div class="hero"></div>
</template>

<style scoped>
  .hero {
    position: relative;
    min-height: 100px;
    display: flex;
    align-items: center;
    justify-content: center;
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
