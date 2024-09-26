<script setup>
  import BaseLayout from '../layout/base-layout.vue';
  import Header from '../header-contact-us.vue';
  import Footer from '../footer-main.vue';
  import Contact from '../contact-us/contact-information-wrapper.vue';
</script>

<template>
  <BaseLayout>
    <template v-slot:header>
      <Header></Header>
    </template>
    <Contact></Contact>
    <template v-slot:footer>
      <Footer></Footer>
    </template>
  </BaseLayout>
</template>

<style scoped></style>
