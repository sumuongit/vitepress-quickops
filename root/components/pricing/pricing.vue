<script setup>
import Layout from '../layout/custom-layout.vue'
import Header from '../header-pricing.vue'
// import PricingCard from '../pricing/pricing-card.vue'
// import PricingTable from '../pricing/pricing-table.vue'
import Faq from '../pricing/faq.vue'
import Footer from '../footer/footer-pricing.vue'
</script>

<template>
    <Layout>
        <template v-slot:header>
            <Header></Header>
        </template>
        <!-- <PricingCard></PricingCard>
        <PricingTable></PricingTable> -->
        <Faq></Faq>
        <template v-slot:footer>
            <Footer></Footer>
        </template>
    </Layout>
</template>

<style scoped></style>