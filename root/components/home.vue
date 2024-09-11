<script setup>
import BaseLayout from './layout/base-layout.vue'
import Header from './header.vue'
import Endorsement from './home/endorsement.vue'
import Features from './home/features.vue'
import Footer from './footer/footer-home.vue'
</script>

<template>
    <BaseLayout class="wrapper">
        <template v-slot:header>
            <Header></Header>
        </template>
        <Endorsement></Endorsement>
        <Features></Features>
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