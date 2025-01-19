<script setup>
import { ref, onMounted, onServerPrefetch } from 'vue';
//import { useData } from 'vitepress'; //
import { useHead } from '@vueuse/head';
import BlogDetailLayout from '../components/blog/blog-detail-layout.vue';
import BlogDetailTopBar from '../components/blog/blog-detail-topbar.vue';
import BlogDetailLeftBar from '../components/blog/blog-detail-leftbar.vue';
import BlogDetailBottomBar from '../components/blog/blog-detail-bottombar.vue';
//import blogData from '../data/blog-data.json';
import axios from 'axios'; //

let baseUrl = '';
if (import.meta.env.MODE === 'development') {
    baseUrl = import.meta.env.VITE_DEV_BASE_URL;
} else if (import.meta.env.MODE === 'production') {
    baseUrl = import.meta.env.VITE_PRO_BASE_URL;
} else {
    console.log('Running client in unknown or development mode');
}

//const blogItems = ref(blogData);

//const blogData = ref({}); //
//const { frontmatter } = useData(); //
//const currentSlug = ref('');
const blog = ref(null);
const isLoading = ref(true); //
const error = ref(null); //

// function findBlogBySlug(slug) {
//     return blogItems.value.find(blog => blog.slug === slug);
// }
// Function to fetch blog by slug
//const fetchBlogContent = async (id) => {
onServerPrefetch(async () => {
    const pathArray = window.location.pathname.split('/');
    const blogId = pathArray[pathArray.length - 1]
    try {
        const response = await axios.get(`${baseUrl}/api/blog/read/${blogId}`);
        blog.value = response.data;

        // Dynamically set meta information for SEO and Open Graph
        useHead({
            title: blog.value.title,
            //description: blog.value.description,
            meta: [
                { name: 'description', content: blog.value.description },
                { property: 'og:title', content: blog.value.title },
                { property: 'og:description', content: blog.value.description },
                { property: 'og:image', content: blog.value.banner },
            ],
        });
    } catch (err) {
        error.value = err.response?.data?.error || 'Failed to fetch blog data.';
    } finally {
        isLoading.value = false;
    }
});

// function setFrontmatter(blog) {
//     frontmatter.value.title = blog.title;
//     frontmatter.value.description = blog.description;
//     frontmatter.value.head = [
//         ['meta', { property: 'og:title', content: blog.title }],
//         ['meta', { property: 'og:description', content: blog.description }],
//         ['meta', { property: 'og:image', content: blog.ogImage }],
//     ];
// }

// onMounted(async () => {
//     if (typeof window !== 'undefined') {
//         const pathArray = window.location.pathname.split('/');
//         currentSlug.value = pathArray[pathArray.length - 1].replace('.html', '');
//         //blog.value = findBlogBySlug(currentSlug.value);
//         blogData.value = await fetchBlogContent(blogId.value);
//         //fetchBlogBySlug(currentSlug.value); //
//         setFrontmatter(blogData.value); //
//     }
// });
</script>

<template>
    <div>
        <div v-if="isLoading">
            <p>Loading...</p>
        </div>
        <div v-else-if="error">
            <p>{{ error }}</p>
        </div>
        <div v-else-if="blog">
            <BlogDetailLayout>
                <template v-slot:topBar>
                    <BlogDetailTopBar :title="blog.title" :categoryFull="blog.categoryFull" />
                </template>
                <template v-slot:leftBar>
                    <BlogDetailLeftBar :date="blog.date" :author="blog.author" :title="blog.title" :slug="blog.slug" />
                </template>
                <template v-slot:bodyContent>
                    <div class="d-flex flex-column">
                        <img :src="blog.banner" class="banner" />
                        <div v-html="blog.content"></div>
                        <!-- <div class="blog-content">
                            {{ blog.content }}
                        </div> -->
                    </div>
                </template>
                <template v-slot:bottomBar>
                    <BlogDetailBottomBar :title="blog.title" :slug="blog.slug" />
                </template>
            </BlogDetailLayout>
        </div>
        <div v-else>
            <p>No blog found!</p>
        </div>
    </div>
</template>

<style scoped>
.banner {
    width: 100%;
}

/* .blog-content {
  padding: 20px;
}

@media screen and (max-width: 1280px) {
  .banner {
    width: 90%;
  }
}

@media screen and (max-width: 768px) {
  .banner {
    width: 100%;
  }
} */
</style>