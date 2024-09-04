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
        <!-- <Clients></Clients> -->
        <Endorsement></Endorsement>
        <Features></Features>
        <!-- <MissionVision></MissionVision> -->
        <!-- <Products></Products> -->
        <!-- <Services></Services> -->
        <!-- <Team></Team> -->
            <!-- <Insights></Insights> -->
        <!-- <HiringExpert></HiringExpert> -->
        <template v-slot:footer>
            <Footer></Footer>
        </template>
    </Layout>
</template>

<style scoped></style>