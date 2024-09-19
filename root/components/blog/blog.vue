<script setup>
import BaseLayout from '../layout/base-layout.vue'
import Header from '../header-blog.vue'
import Blogs from '../blog/blogs.vue'
import Footer from '../footer.vue'
</script>

<template>
    <BaseLayout class="wrapper">
        <template v-slot:header>
            <Header></Header>
        </template>
        <blogs></blogs>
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