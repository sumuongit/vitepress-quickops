<script setup>
import BaseLayout from '../layout/base-layout.vue'
import Header from '../header-book-demo.vue'
import Footer from '../footer.vue'
import Demo from '../book-demo/demo.vue'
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