<script setup>
import BaseLayout from '../layout/base-layout.vue'
import Header from '../header-contact-us.vue'
import Footer from '../footer.vue'
import Contact from '../contact-us/contact.vue'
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