<script setup>
  import { ref, onMounted } from 'vue';
  import BlogDetailLayout from '../blog/blog-detail-layout.vue';
  import BlogDetailTopBar from '../blog/blog-detail-topbar.vue';
  import BlogDetailLeftBar from '../blog/blog-detail-leftbar.vue';
  import BlogDetailBottomBar from '../blog/blog-detail-bottombar.vue';
  //import markdownIt from 'markdown-it';

  const markdownFiles = import.meta.glob('../../blogs/*.md', {
    query: '?raw',
    import: 'default'
  });

  const markdownContent = ref('');
  const title = ref(null);
  const date = ref(null);
  const author = ref(null);
  const category = ref(null);
  const slug = ref(null);
  const url = ref(null);

  onMounted(async () => {
    url.value = window.location.href;
    console.log(url.value);

    if (typeof window !== 'undefined' && window.location) {
      const urlParams = new URLSearchParams(window.location.search);
      title.value = urlParams.get('title');
      date.value = urlParams.get('date');
      author.value = urlParams.get('author');
      category.value = urlParams.get('category');
      slug.value = urlParams.get('slug');
    }

    //console.log('Slug:', slug.value);
    const markdownFile = markdownFiles[`../../blogs/${slug.value}.md`];

    //console.log('Markdown File:', markdownFile);

    if (markdownFile) {
      try {
        const markdown = await markdownFile();
        //console.log('Markdown Module:', markdown);
        //const md = markdownIt();
        markdownContent.value = markdown; // md.render(markdown);
        //console.log('Markdown Content:', markdownContent.value);
      } catch (error) {
        markdownContent.value = 'Failed to load the markdown file!';
        console.error(error);
      }
    } else {
      markdownContent.value = 'Markdown file not found!';
    }
  });
</script>

<template>
  <BlogDetailLayout class="wrapper">
    <template v-slot:topBar>
      <BlogDetailTopBar :title="title" :category="category"></BlogDetailTopBar>
    </template>
    <template v-slot:leftBar>
      <BlogDetailLeftBar
        :date="date"
        :author="author"
        :title="title"
        :url="url"
      ></BlogDetailLeftBar>
    </template>
    <template v-slot:bodyContent>
      <div v-html="markdownContent"></div>
    </template>
    <template v-slot:bottomBar>
      <BlogDetailBottomBar :title="title" :url="url"></BlogDetailBottomBar>
    </template>
  </BlogDetailLayout>
</template>

<style scoped>
  .wrapper {
    background-color: #fff;
  }
</style>
