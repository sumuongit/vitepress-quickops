<script setup>
import BaseLayout from '../layout/base-layout.vue'
import Header from '../header-solutions.vue'
import CloudEnvironment from '../solutions/cloud-environment.vue'
import Features from '../solutions/features.vue'
import Faq from '../solutions/faq.vue'
import Footer from '../footer/footer-other.vue'
</script>

<template>
    <BaseLayout class="wrapper">
        <template v-slot:header>
            <Header></Header>
        </template>
        <CloudEnvironment></CloudEnvironment>
        <Features></Features>
        <Faq></Faq>
        <template v-slot:footer>
            <Footer></Footer>
        </template>
    </BaseLayout>
</template>

<style scoped>
.wrapper {
    background-color: #FFF;
}
</style>