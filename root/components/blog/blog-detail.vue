<script setup>
import { ref, onMounted } from 'vue';
import { useData } from 'vitepress';
import { useHead } from '@vueuse/head';
import BlogDetailLayout from '../../components/blog/blog-detail-layout.vue';
import BlogDetailTopBar from '../../components/blog/blog-detail-topbar.vue';
import BlogDetailLeftBar from '../../components/blog/blog-detail-leftbar.vue';
import BlogDetailBottomBar from '../../components/blog/blog-detail-bottombar.vue';
import axios from 'axios';

let baseUrl = '';
if (import.meta.env.MODE === 'development') {
    baseUrl = import.meta.env.VITE_DEV_BASE_URL;
} else if (import.meta.env.MODE === 'production') {
    baseUrl = import.meta.env.VITE_PRO_BASE_URL;
} else {
    console.log('Running client in unknown or development mode');
}

const { frontmatter } = useData();
const blog = ref(null);
const isLoading = ref(true);
const error = ref(null);

const fetchBlogData = async (id) => {
    try {
        const response = await axios.get(`${baseUrl}/api/blog/read/${id}`);
        blog.value = response.data.data;

        // Dynamically set meta information for SEO and Open Graph
        // useHead({
        //     title: blog.value.title,
        //     //description: blog.value.description,
        //     meta: [
        //         { name: 'description', content: blog.value.description },
        //         { property: 'og:title', content: blog.value.title },
        //         { property: 'og:description', content: blog.value.description },
        //         { property: 'og:image', content: blog.value.banner },
        //     ],
        // });
        setFrontmatter(blog.value);
    } catch (err) {
        error.value = err.response?.data?.error || 'Failed to fetch blog data.';
    } finally {
        isLoading.value = false;
    }
};

// function setFrontmatter(blog) {
//     frontmatter.value.title = blog.title;
//     frontmatter.value.description = blog.description;
//     frontmatter.value.head = [
//         ['meta', { property: 'og:title', content: blog.title }],
//         ['meta', { property: 'og:description', content: blog.description }],
//         ['meta', { property: 'og:image', content: blog.ogImage }],
//     ];
// }

function setFrontmatter(blog) {
    // Dynamically update the frontmatter
    frontmatter.value.title = blog.title;
    frontmatter.value.description = blog.description;
    frontmatter.value.head = [
        ['meta', { property: 'og:title', content: blog.title }],
        ['meta', { property: 'og:description', content: blog.description }],
        ['meta', { property: 'og:image', content: blog.banner }], // Use the blog's banner image
    ];

    // Dynamically set meta tags using useHead (this will apply changes to the document <head>)
    useHead({
        title: blog.title,
        meta: [
            { name: 'description', content: blog.description },
            { property: 'og:title', content: blog.title },
            { property: 'og:description', content: blog.description },
            { property: 'og:image', content: blog.banner },
        ]
    });
}

onMounted(async () => {
    const queryParams = new URLSearchParams(window.location.search);
    const blogId = queryParams.get('id');
    if (blogId) {
        await fetchBlogData(blogId);
        //setFrontmatter(blogData.value);
    } else {
        error.value = 'Blog ID is missing in the URL.';
    }
});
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
                    <BlogDetailTopBar :title="blog.title" :category="blog.category" />
                </template>
                <template v-slot:leftBar>
                    <BlogDetailLeftBar :date="blog.date" :author="blog.author" :title="blog.title" :id="blog._id" />
                </template>
                <template v-slot:bodyContent>
                    <div class="d-flex flex-column">
                        <img :src="blog.banner" class="banner" />
                        <div v-html="blog.content"></div>
                    </div>
                </template>
                <template v-slot:bottomBar>
                    <BlogDetailBottomBar :title="blog.title" :id="blog._id" />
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
</style>