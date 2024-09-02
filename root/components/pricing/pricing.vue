<script setup>
import Layout from '../layout/custom-layout.vue'
import HeaderPricing from '../header-pricing.vue'
import Footer from '../footer.vue'
</script>

<template>
    <Layout>
        <template v-slot:header>
            <HeaderPricing></HeaderPricing>
        </template>       
        <template v-slot:footer>
            <Footer></Footer>
        </template>
    </Layout>
</template>

<style scoped></style>