<script setup>
  import BaseLayout from '../layout/base-layout.vue';
  import Header from '../header-pricing.vue';
  import Faq from '../pricing/faq-section.vue';
  import Footer from '../footer/footer-other.vue';
</script>

<template>
  <BaseLayout>
    <template v-slot:header>
      <Header></Header>
    </template>
    <Faq></Faq>
    <template v-slot:footer>
      <Footer></Footer>
    </template>
  </BaseLayout>
</template>

<style scoped>  
</style>

