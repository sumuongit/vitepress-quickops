<script setup>
  const props = defineProps({
    title: String,
    categoryFull: String
  });
</script>

<template>
  <div
    class="d-flex justify-space-between"
    data-aos="fade-up"
    data-aos-delay="100"
  >
    <div class="d-flex justify-center align-center ga-1 pa-2">
      <v-btn density="default" class="elevation-0 blog-category"
        >{{ props.categoryFull }}
      </v-btn>
    </div>
    <div class="d-flex align-center ga-2">
      <a href="/blog" class="blog">Blog</a>
      <v-img
        width="16px"
        height="16px"
        src="/images/blog/chevron_right.png"
      ></v-img>
      <span class="details">Details</span>
    </div>
  </div>
  <span class="blog-title" data-aos="fade-up" data-aos-delay="100">{{
    props.title
  }}</span>
</template>

<style scoped>
  .blog-title {
    color: #1f2937;
    font-family: 'General Sans Medium';
    font-size: 36px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
  }

  .blog-category {
    cursor: default;
    color: #fff;
    font-family: 'General Sans';
    font-size: 13px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    letter-spacing: -0.13px;
    height: 21px;
    border-radius: 4px;
    background: var(
      --gradiant,
      linear-gradient(180deg, #fc6200 0%, #d24121 100%)
    );
    text-transform: unset !important;
  }

  .blog {
    color: var(--11-Text-Color-Light-01-Text-Primary, #212b36);
    font-family: 'General Sans Medium';
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 24px;
  }

  .details {
    color: var(--11-Text-Color-Light-03-Text-Disabled, #919eab);
    font-family: 'General Sans Medium';
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 24px;
  }

  a {
    text-decoration: none;
  }

  a:hover {
    color: var(--11-Text-Color-Light-01-Text-Primary, #212b36);
  }
</style>
