<script setup>
import Layout from './layout/custom-layout.vue'
import Header from './header.vue'
import Endorsement from './home/endorsement.vue'
import Features from './home/features.vue'
import Footer from './footer/footer-home.vue'
</script>

<template>
    <Layout>
        <template v-slot:header>
            <Header></Header>
        </template>
        <Endorsement></Endorsement>
        <Features></Features>
        <template v-slot:footer>
            <Footer></Footer>
        </template>
    </Layout>
</template>

<style scoped></style>