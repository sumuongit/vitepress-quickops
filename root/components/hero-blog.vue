<script setup>
  import { ref } from 'vue';
  import Blogs from './blog/blog-list.vue';

  const selectedCategory = ref('all');

  const handleCategoryClick = (cat) => {
    selectedCategory.value = cat;
};
</script>

<template>
  <div class="hero">
    <div
      class="d-flex flex-column justify-center align-center ga-5 hero-container"
    >
      <div
        class="d-flex justify-center align-center ga-1 pa-2"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <v-btn density="default" class="elevation-0 hero-featured">Blog </v-btn>
      </div>
      <div class="d-flex flex-column" data-aos="fade-up" data-aos-delay="200">
        <div class="hero-title">Blog & Resources</div>
      </div>
      <div class="hero-sub-title" data-aos="fade-up" data-aos-delay="300">
        Discover our useful resources and read articles on different categories.
      </div>
      <div>
        <div
          class="d-flex justify-space-around pa-0 switch-btn"
          style="
            background: #ebf5f7;
            border-radius: 50px;
            margin: 1px !important;
            padding: 5px !important;
          "
        >
          <v-btn-toggle
            v-model="selectedCategory"
            rounded="xl"
            class="responsive-toggle"
          >
            <span
              class="d-flex align-center"
              :class="selectedCategory === 'all' ? 'active' : ''"
              ><v-btn
                value="all"
                :class="selectedCategory === 'all' ? 'active' : ''"
                class="switch-btn-inner"
                style="width: auto; padding: 10px; background-color: #ebf5f7"
                @click="handleCategoryClick('all')">All</v-btn
              ></span
            >
            <span
              class="d-flex align-center"
              :class="selectedCategory === 'insights' ? 'active' : ''"
              ><v-btn
                value="insights"
                :class="selectedCategory === 'insights' ? 'active' : ''"
                class="switch-btn-inner"
                style="width: auto; padding: 10px; background-color: #ebf5f7"
                @click="handleCategoryClick('insights')">Opinions & Insights</v-btn
              ></span
            >
            <span
              class="d-flex align-center"
              :class="selectedCategory === 'platform' ? 'active' : ''"
              ><v-btn
                value="platform"
                :class="selectedCategory === 'platform' ? 'active' : ''"
                class="switch-btn-inner"
                style="width: auto; padding: 10px; background-color: #ebf5f7"
                @click="handleCategoryClick('platform')">The Platform</v-btn
              ></span
            >
            <span
              class="d-flex align-center"
              :class="selectedCategory === 'culture' ? 'active' : ''"
              ><v-btn
                value="culture"
                :class="selectedCategory === 'culture' ? 'active' : ''"
                class="switch-btn-inner"
                style="width: auto; padding: 10px; background-color: #ebf5f7"
                @click="handleCategoryClick('culture')">Company Culture</v-btn
              ></span
            >
            <span
              class="d-flex align-center"
              :class="selectedCategory === 'news' ? 'active' : ''"
              ><v-btn
                value="news"
                :class="selectedCategory === 'news' ? 'active' : ''"
                class="switch-btn-inner"
                style="width: auto; padding: 10px; background-color: #ebf5f7"
                @click="handleCategoryClick('news')">Highnote News</v-btn
              ></span
            >
          </v-btn-toggle>
        </div>
      </div>
    </div>
  </div>
  <Blogs :category="selectedCategory"></Blogs>
</template>

<style scoped>
  .hero {
    position: relative;
    min-height: 350px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .hero-container {
    margin-top: 100px;
  }

  .hero-featured {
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

  .hero-title {
    color: #1f2937;
    text-align: center;
    font-family: 'General Sans';
    font-size: 36px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
  }

  .hero-sub-title {
    color: #3f3e3e;
    text-align: center;
    font-family: Inter;
    font-size: 18px;
    font-style: normal;
    font-weight: 400;
    line-height: 30px;
  }

  .v-btn-group .v-btn,
  .v-btn-group span {
    border-radius: 50px;
  }

  .responsive-toggle {
    display: flex;
    justify-content: center;
  }

  .switch-btn-inner {
    text-align: center;
    font-family: 'General Sans Bold';
    font-size: 18px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    height: 85px;
    padding: 10px 20px;
    text-transform: unset !important;
    letter-spacing: unset;
  }

  .switch-btn-inner:hover {
    background-color: #ffffff !important;
  }

  .v-btn--active.switch-btn-inner {
    font-weight: 600;
    background: var(
      --Linear,
      linear-gradient(90deg, #000 0.75%, #fc6200 59.42%)
    );
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .active {
    background-color: #fff;
  }

  /* Adjust size for a 1280px screen */
  @media screen and (max-width: 1280px) {
  }

  /* Further adjustments for smaller screens */
  @media screen and (max-width: 768px) {
    .hero {
      padding: 20px;
    }

    .responsive-toggle {
      flex-wrap: wrap;
    }

    .switch-btn {
      background: transparent !important;
    }

    .v-btn-group--density-default.v-btn-group {
      height: unset;
    }

    .v-btn-group .v-btn {
      margin: 2px;
    }
  }

  @media screen and (max-width: 480px) {
  }
</style>
./blog/blog-list.vue
