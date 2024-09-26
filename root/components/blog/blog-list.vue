<script setup>
  import { ref, watch, computed } from 'vue';
  import ReusableBlogCard from '../../components/reusable-component/reusable-blog-card.vue';

  const blogItems = ref([
    {
      banner: '/images/blog/blog-1.png',
      date: 'June 14, 2024',
      author: 'Asim Ibne Ilyus',
      title:
        'The Impact of Technology on the Workplace: How Technology is Changing',
      category: 'insights',
      categoryFull: 'Opinions and Insights',
      slug: 'blog1'
    },
    {
      banner: '/images/blog/blog-2.png',
      date: 'June 20, 2024',
      author: 'Salahuddin Ahmed',
      title: 'Technology on the Workplace: How Technology is Changing',
      category: 'platform',
      categoryFull: 'The Platform',
      slug: 'blog2'
    },
    {
      banner: '/images/blog/blog-3.png',
      date: 'June 27, 2024',
      author: 'Rafez Ahmed',
      title: 'How Technology is Changing',
      category: 'culture',
      categoryFull: 'Company Culture',
      slug: 'blog3'
    },
    {
      banner: '/images/blog/blog-4.png',
      date: 'June 14, 2024',
      author: 'Asim Ibne Ilyus',
      title:
        'The Impact of Technology on the Workplace: How Technology is Changing',
      category: 'news',
      categoryFull: 'Highnote News',
      slug: 'blog4'
    },
    {
      banner: '/images/blog/blog-5.png',
      date: 'June 14, 2024',
      author: 'Asim Ibne Ilyus',
      title:
        'The Impact of Technology on the Workplace: How Technology is Changing',
      category: 'insights',
      categoryFull: 'Opinions and Insights',
      slug: 'blog5'
    },
    {
      banner: '/images/blog/blog-6.png',
      date: 'June 14, 2024',
      author: 'Asim Ibne Ilyus',
      title:
        'The Impact of Technology on the Workplace: How Technology is Changing',
      category: 'insights',
      categoryFull: 'Opinions and Insights',
      slug: 'blog6'
    },
    {
      banner: '/images/blog/blog-7.png',
      date: 'June 14, 2024',
      author: 'Asim Ibne Ilyus',
      title:
        'The Impact of Technology on the Workplace: How Technology is Changing',
      category: 'platform',
      categoryFull: 'The Platform',
      slug: 'blog7'
    },
    {
      banner: '/images/blog/blog-8.png',
      date: 'June 14, 2024',
      author: 'Asim Ibne Ilyus',
      title:
        'The Impact of Technology on the Workplace: How Technology is Changing',
      category: 'news',
      categoryFull: 'Highnote News',
      slug: 'blog8'
    },
    {
      banner: '/images/blog/blog-9.png',
      date: 'June 14, 2024',
      author: 'Asim Ibne Ilyus',
      title:
        'The Impact of Technology on the Workplace: How Technology is Changing',
      category: 'insights',
      categoryFull: 'Opinions and Insights',
      slug: 'blog9'
    },
    {
      banner: '/images/blog/blog-7.png',
      date: 'June 14, 2024',
      author: 'Asim Ibne Ilyus',
      title:
        'The Impact of Technology on the Workplace: How Technology is Changing',
      category: 'news',
      categoryFull: 'Highnote News',
      slug: 'blog10'
    },
    {
      banner: '/images/blog/blog-8.png',
      date: 'June 14, 2024',
      author: 'Asim Ibne Ilyus',
      title:
        'The Impact of Technology on the Workplace: How Technology is Changing',
      category: 'culture',
      categoryFull: 'Company Culture',
      slug: 'blog11'
    },
    {
      banner: '/images/blog/blog-9.png',
      date: 'June 14, 2024',
      author: 'Asim Ibne Ilyus',
      title:
        'The Impact of Technology on the Workplace: How Technology is Changing',
      category: 'platform',
      categoryFull: 'The Platform',
      slug: 'blog12'
    }
  ]);

  const props = defineProps({
    category: String
  });

  const itemsPerPage = 9;
  const currentPage = ref(1);

  watch(
    () => props.category,
    () => {
      currentPage.value = 1;
    }
  );

  const filteredItems = computed(() => {
    //currentPage.value = 1;
    if (props.category === 'all') {
      return blogItems.value;
    }
    return blogItems.value.filter(item => item.category === props.category);
  });

  const paginatedItems = computed(() => {
    const start = 0; // (currentPage.value - 1) * itemsPerPage
    const end = currentPage.value * itemsPerPage;
    return filteredItems.value.slice(start, end);
  });

  const loadMore = () => {
    if (currentPage.value * itemsPerPage < filteredItems.value.length) {
      currentPage.value++;
    }
  };

  const isListExhausted = computed(() => {
    return currentPage.value * itemsPerPage >= filteredItems.value.length;
  });
</script>

<template>
  <div class="d-flex flex-column">
    <div class="container">
      <div class="content-body">
        <div
          class="d-flex flex-column justify-center align-center ga-5"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <v-btn density="default" class="elevation-0 meet-quickOps-btn"
            >DevOps Features</v-btn
          >
          <div
            class="d-flex flex-column"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div class="transforming-cloud">
              Transformative Features for Modern Cloud Environments
            </div>
          </div>
          <div class="hero-sub-title" data-aos="fade-up" data-aos-delay="300">
            QuickOps offers a comprehensive suite of tools designed to
            streamline your cloud operations.
          </div>
        </div>
        <v-container fluid>
          <v-row>
            <ReusableBlogCard
              v-for="(card, index) in paginatedItems"
              :key="index"
              :banner="card.banner"
              :title="card.title"
              :date="card.date"
              :author="card.author"
              :category="card.categoryFull"
              :slug="card.slug"
            >
            </ReusableBlogCard>
          </v-row>
        </v-container>
        <v-btn v-if="!isListExhausted" @click="loadMore" flat class="load-more">
          <span style="margin-right: 5px">Load More</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="15"
            height="14"
            viewBox="0 0 15 14"
            fill="none"
          >
            <path
              d="M7.33273 12.6536C7.27906 12.6314 7.23071 12.5994 7.19046 12.5592L3.10712 8.47585C3.02196 8.39068 2.97881 8.27867 2.97881 8.16667C2.97881 8.05467 3.02137 7.94265 3.10712 7.85748C3.27804 7.68657 3.55514 7.68657 3.72606 7.85748L7.06271 11.1941L7.06271 1.75C7.06271 1.5085 7.25871 1.3125 7.50021 1.3125C7.74171 1.3125 7.93771 1.5085 7.93771 1.75L7.93771 11.1936L11.2744 7.85691C11.4453 7.686 11.7224 7.686 11.8933 7.85691C12.0642 8.02783 12.0642 8.30493 11.8933 8.47585L7.80996 12.5592C7.76971 12.5994 7.72136 12.6314 7.66769 12.6536C7.56036 12.6979 7.44006 12.6979 7.33273 12.6536Z"
              fill="black"
            />
          </svg>
        </v-btn>
      </div>
    </div>
  </div>
</template>

<style scoped>
  .container {
    display: flex;
    justify-content: center;
  }

  .content-body {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 80%;
    gap: 50px;
    padding: 0 0 100px 0;
  }

  .meet-quickOps-btn {
    height: 21px;
    color: #fff;
    font-family: 'General Sans';
    font-size: 13px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    letter-spacing: -0.13px;
    border-radius: 4px;
    background: var(
      --gradiant,
      linear-gradient(180deg, #fc6200 0%, #d24121 100%)
    );
    text-transform: unset !important;
  }

  .transforming-cloud {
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

  .load-more {
    width: 197px;
    height: 62px !important;
    border-radius: 6px;
    border: 1px solid #d0d0d0;
    background: #fff;
    color: var(--Black, #000);
    text-align: center;
    font-family: 'General Sans Medium';
    font-size: 18px;
    font-style: normal;
    font-weight: 500;
    line-height: 24px;
    letter-spacing: -0.18px;
    text-transform: unset !important;
    text-decoration: none;
  }

  .ReusableBlogCard:hover {
    cursor: pointer;
  }

  /* Adjust size for a 1280px screen */
  @media screen and (max-width: 1280px) {
  }

  /* Further adjustments for smaller screens */
  @media screen and (max-width: 768px) {
    .content-body {
      width: 90%;
    }

    .transforming-cloud {
      font-size: 26px;
    }

    .v-container {
      padding: unset;
    }
  }

  @media screen and (max-width: 480px) {
  }
</style>
