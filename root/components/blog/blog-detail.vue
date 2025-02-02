<script setup>
import { ref, onMounted, watch, toRaw } from 'vue';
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

const updateMetaTags = (blog) => {
    const blogRawData = toRaw(blog);

    if (!blogRawData) return;

    document.title = blogRawData.title;

    const metaTags = [
        { name: "description", content: blogRawData.description },
        { property: "og:title", content: blogRawData.title },
        { property: "og:description", content: blogRawData.description },
        { property: "og:image", content: `${baseUrl}/${blogRawData.banner}` },
        { property: "og:url", content: `${baseUrl}/blog-detail?id=${blogRawData._id}` },
        { property: "og:type", content: "article" }
    ];

    metaTags.forEach(({ name, property, content }) => {
        let meta = document.querySelector(`meta[${name ? 'name' : 'property'}='${name || property}']`);
        if (meta) {
            meta.setAttribute("content", content);
        } else {
            meta = document.createElement("meta");
            if (name) meta.setAttribute("name", name);
            if (property) meta.setAttribute("property", property);
            meta.setAttribute("content", content);
            document.head.appendChild(meta);
        }
    });
};

const fetchBlogData = async (id) => {
    try {
        const response = await axios.get(`${baseUrl}/api/blog/read/${id}`);
        blog.value = response.data.data;
    } catch (err) {
        error.value = err.response?.data?.error || 'Failed to fetch blog data.';
    } finally {
        isLoading.value = false;
    }
};

// Watch for blog data change and update meta tags dynamically
watch(blog, (newValue) => {
    if (newValue) {
        updateMetaTags(newValue);
    }
});

onMounted(async () => {
    const queryParams = new URLSearchParams(window.location.search);
    const blogId = queryParams.get('id');
    if (blogId) {
        await fetchBlogData(blogId);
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