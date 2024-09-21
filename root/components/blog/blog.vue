<script setup>
import BaseLayout from '../layout/base-layout.vue'
import Header from '../header-blog.vue'
import Footer from '../footer.vue'
</script>

<template>
    <BaseLayout class="wrapper">
        <template v-slot:header>
            <Header></Header>
        </template>        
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