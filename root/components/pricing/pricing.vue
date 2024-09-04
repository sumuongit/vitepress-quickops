<script setup>
import Layout from '../layout/custom-layout.vue'
import Header from '../header-pricing.vue'
import Footer from '../footer/footer-pricing.vue'
</script>

<template>
    <Layout>
        <template v-slot:header>
            <Header></Header>
        </template>       
        <template v-slot:footer>
            <Footer></Footer>
        </template>
    </Layout>
</template>

<style scoped></style>