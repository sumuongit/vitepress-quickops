<script setup>
import { computed } from 'vue';

  let baseUrl = '';
  if (import.meta.env.MODE === 'development') {
    baseUrl = import.meta.env.VITE_DEV_BASE_URL;
  } else if (import.meta.env.MODE === 'production') {
    baseUrl = import.meta.env.VITE_PRO_BASE_URL;
  } else {
    console.log('Running client in unknown or development mode');
  }

  const props = defineProps({
    date: String,
    author: String,
    title: String,
    slug: String    
  });

  const linkedinShareUrl = computed(
    () =>
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${baseUrl}/blogs/${props.slug}.html`)}`
  );
  const twitterShareUrl = computed(
    () =>
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(`${baseUrl}/blogs/${props.slug}.html`)}`
  );
  const facebookShareUrl = computed(
    () =>
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${baseUrl}/blogs/${props.slug}.html`)}`
  );
</script>

<template>
  <div class="d-flex flex-column ga-10">
    <div class="d-flex flex-column ga-1">
      <div class="textHead">Date</div>
      <div class="text">{{ props.date }}</div>
    </div>
    <div class="d-flex flex-column ga-1">
      <div class="textHead">Author</div>
      <div class="text">{{ props.author }}</div>
    </div>
    <div class="d-flex flex-column ga-1">
      <div class="textHead">Share</div>
      <div class="d-flex ga-3 mr-16">
        <a :href="linkedinShareUrl"
          ><v-img
            href=""
            width="24px"
            height="24px"
            src="/images/blog/linkedin.png"
          ></v-img
        ></a>
        <a :href="twitterShareUrl"
          ><v-img
            href=""
            width="24px"
            height="24px"
            src="/images/blog/x.png"
          ></v-img
        ></a>
        <a :href="facebookShareUrl"
          ><v-img
            href=""
            width="24px"
            height="24px"
            src="/images/blog/facebook.png"
          ></v-img
        ></a>
      </div>
    </div>
    <div class="d-flex">
      <v-btn
        density="default"
        href="/contact-us"
        class="elevation-0 book-a-demo-btn"
      >
        <span style="margin-right: 5px">Get Started</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
        >
          <path
            d="M12.6536 7.16751C12.6314 7.22118 12.5994 7.26954 12.5592 7.30979L8.47585 11.3931C8.39068 11.4783 8.27867 11.5214 8.16667 11.5214C8.05467 11.5214 7.94265 11.4789 7.85748 11.3931C7.68657 11.2222 7.68657 10.9451 7.85748 10.7742L11.1941 7.43753H1.75C1.5085 7.43753 1.3125 7.24153 1.3125 7.00003C1.3125 6.75853 1.5085 6.56253 1.75 6.56253H11.1936L7.85691 3.22588C7.686 3.05497 7.686 2.77786 7.85691 2.60695C8.02783 2.43603 8.30493 2.43603 8.47585 2.60695L12.5592 6.69028C12.5994 6.73053 12.6314 6.77889 12.6536 6.83255C12.6979 6.93989 12.6979 7.06018 12.6536 7.16751Z"
            fill="white"
          />
        </svg>
      </v-btn>
    </div>
  </div>
</template>

<style scoped>
  .textHead {
    color: var(--Black, #000);
    font-family: Inter;
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: normal;
    letter-spacing: -0.14px;
    text-transform: uppercase;
  }

  .text {
    color: #3f3e3e;
    font-family: Inter;
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 20px;
  }

  .book-a-demo-btn {
    height: 52px;
    border-radius: 6px;
    background: var(--Color-3, #fc6200);
    color: #fff;
    font-family: 'General Sans';
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 24px;
    letter-spacing: -0.16px;
    text-transform: unset !important;
    text-decoration: none;
  }

  .book-a-demo-btn:hover {
    color: #fff;
  }
</style>
