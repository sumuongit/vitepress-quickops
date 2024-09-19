<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';

const props = defineProps({
  banner: String,
  date: String,
  author: String,
  title: String,
  category: String
});

const windowWidth = ref(typeof window !== 'undefined' ? window.innerWidth : 0);
const isMobile = computed(() => windowWidth.value < 768);

// Watch for window resize using a reactive windowWidth
const handleResize = () => {
  windowWidth.value = window.innerWidth;
};

onMounted(() => {
  if (typeof window !== 'undefined') {
    windowWidth.value = window.innerWidth;
    window.addEventListener('resize', handleResize);
  }
});

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', handleResize);
  }
});
</script>

<template>
  <v-col :cols="isMobile ? 12 : 4" class="d-flex justify-center align-center">
    <div class="d-flex flex-grow-1 card">
      <v-card class="d-flex flex-column flex-grow-1 elevation-0">
        <v-card-title class="d-flex flex-column ga-5">
          <div class="d-flex justify-center align-center">
            <v-img width="auto" :src="banner" aspect-ratio="16/9" cover></v-img>
          </div>
          <div class="d-flex ga-1 date-author">
            <span>{{ date }}</span>
            <span>-</span>
            <span>
              {{ author }}
            </span>
          </div>
        </v-card-title>
        <v-card-text class="d-flex">
          <span class="blog-title">{{ title }}</span>
        </v-card-text>
      </v-card>
    </div>
  </v-col>
</template>

<style scoped>
.card {
  border-radius: 6px;
  background: #FFF;
}

.v-img {
  border-radius: 6px;
}

.date-author {
  color: #3F3E3E;
  font-family: Inter;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.14px;
}

.blog-title {
  color: #12141D;
  font-family: "General Sans Medium";
  font-size: 24px;
  font-style: normal;
  font-weight: 500;
  line-height: 36px;
}

/* Adjust size for a 1280px screen */
@media screen and (max-width: 1280px) {}

/* Further adjustments for smaller screens */
@media screen and (max-width: 768px) {  
    .v-col {
        padding: unset;
    }   
}

@media screen and (max-width: 480px) {}
</style>
