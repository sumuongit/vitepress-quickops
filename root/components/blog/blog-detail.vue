<script setup>
import { ref, onMounted } from 'vue';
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

const blog = ref(null);
const isLoading = ref(true);
const error = ref(null);

const fetchBlogData = async (id) => {
    try {
        const response = await axios.get(`${baseUrl}/api/blog/read/${id}`);
        blog.value = response.data.data;

        // Set meta tags dynamically based on fetched blog data
        const { title, description, banner } = blog.value;

        // Update document title
        document.title = title;

        // Update meta description
        let metaDescription = document.querySelector('meta[name="description"]');
        if (!metaDescription) {
            metaDescription = document.createElement('meta');
            metaDescription.name = 'description';
            document.head.appendChild(metaDescription);
        }
        metaDescription.content = description;

        // Update Open Graph tags
        const ogTags = [
            { property: 'og:title', content: title },
            { property: 'og:description', content: description },
            { property: 'og:image', content: banner },
            { property: 'og:url', content: `${window.location.origin}/blog-detail?id=${id}` },
            { property: 'og:type', content: 'article' },
        ];

        ogTags.forEach((tag) => {
            let metaTag = document.querySelector(`meta[property="${tag.property}"]`);
            if (!metaTag) {
                metaTag = document.createElement('meta');
                metaTag.setAttribute('property', tag.property);
                document.head.appendChild(metaTag);
            }
            metaTag.content = tag.content;
        });
    } catch (err) {
        error.value = err.response?.data?.error || 'Failed to fetch blog data.';
    } finally {
        isLoading.value = false;
    }
};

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
                        <div v-html="blog.content" class="bg-white"></div>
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