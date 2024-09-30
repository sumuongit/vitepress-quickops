<script setup>
  import BaseLayout from '../layout/base-layout.vue';
  import Header from '../header-book-a-demo.vue';
  import Footer from '../footer-main.vue';
  import Demo from '../book-a-demo/book-a-demo-information-wrapper.vue';
</script>

<template>
  <BaseLayout>
    <template v-slot:header>
      <Header></Header>
    </template>
    <Demo></Demo>
    <template v-slot:footer>
      <Footer></Footer>
    </template>
  </BaseLayout>
</template>

<style scoped></style>
