<script setup>
  import ContactInformation from '../contact-us/contact-information.vue';
</script>

<template>
  <v-container class="container">
    <div class="content-body">
      <ContactInformation></ContactInformation>
    </div>
  </v-container>
</template>

<style scoped>
  .container {
    display: flex;
    justify-content: center;
    background: #fff;
  }

  .content-body {
    display: flex;
    flex-direction: column;
    width: 80%;
    gap: 100px;
    padding: 0 0 100px 0;
  }

  /* Adjust size for a 1280px screen */
  @media screen and (max-width: 1280px) {
  }

  /* Further adjustments for smaller screens */
  @media screen and (max-width: 768px) {
    .content-body {
      width: 90%;
      margin-top: 50px;
    }
  }

  @media screen and (max-width: 480px) {
  }
</style>
