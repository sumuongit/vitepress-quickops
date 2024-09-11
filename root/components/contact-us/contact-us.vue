<script setup>
import BaseLayout from '../layout/base-layout.vue'
import Header from '../header-contact-us.vue'
import Footer from '../footer.vue'
import ContactInformation from '../contact-us/contact-information.vue'
</script>

<template>
    <BaseLayout>
        <template v-slot:header>
            <Header></Header>
        </template>
         <ContactInformation></ContactInformation>
        <template v-slot:footer>
            <Footer></Footer>
        </template>
    </BaseLayout>
</template>

<style scoped>

</style>