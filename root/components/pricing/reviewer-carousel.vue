<script setup>
  import { ref, computed, onMounted, onBeforeUnmount } from 'vue';

   const reviews = ref([

  {
    
      companyLogo: '/images/pricing/reviewers/pricingreviewlogo.png',
      text: " QuickOps enabled Ahsan Technologies to reduce cloud costs by 30% in the first quarter, while freeing our team from manual tasks to focus on innovation.",
      photo: '/images/pricing/reviewers/pricereview.png',
      name: 'Adel Wahid',
      designation: 'Director at Ahsan Technologies'
    

  },
  {
    
    companyLogo: '/images/pricing/reviewers/pricingreviewlogo.png',
    text: " QuickOps enabled Ahsan Technologies to reduce cloud costs by 30% in the first quarter, while freeing our team from manual tasks to focus on innovation.",
    photo: '/images/pricing/reviewers/pricereview.png',
    name: 'Adel Wahid',
    designation: 'Director at Ahsan Technologies'
  

},
{
    
    companyLogo: '/images/pricing/reviewers/pricingreviewlogo.png',
    text: " QuickOps enabled Ahsan Technologies to reduce cloud costs by 30% in the first quarter, while freeing our team from manual tasks to focus on innovation.",
    photo: '/images/pricing/reviewers/pricereview.png',
    name: 'Adel Wahid',
    designation: 'Director at Ahsan Technologies'
  

}
    // {
    //   companyLogo: '/images/pricing/reviewers/avenue.png',
    //   text: '"Our DevOps team productivity skyrocketed after adopting QuickOps. What used to take days now happens in minutes. It\'s like having an extra team without the extra headcount."',
    //   photo: '/images/pricing/reviewers/mark-johnson.png',
    //   name: 'Mark Johnson',
    //   designation: 'Lead DevOps Engineer at DataFlow Systems'
    // },
    // {
    //   companyLogo: '/images/pricing/reviewers/avenue.png',
    //   text: '"Our Cloud team productivity skyrocketed after adopting QuickOps. What used to take days now happens in minutes. It\'s like having an extra team without the extra headcount."',
    //   photo: '/images/pricing/reviewers/mark-johnson.png',
    //   name: 'Mark Johnson',
    //   designation: 'Lead DevOps Engineer at DataFlow Systems'
    // },
    // {
    //   companyLogo: '/images/pricing/reviewers/avenue.png',
    //   text: '"Our QuickOps team productivity skyrocketed after adopting QuickOps. What used to take days now happens in minutes. It\'s like having an extra team without the extra headcount."',
    //   photo: '/images/pricing/reviewers/mark-johnson.png',
    //   name: 'Mark Johnson',
    //   designation: 'Lead DevOps Engineer at DataFlow Systems'
    // }
  ]);

  const currentSlide = ref(0);
  const totalSlides = computed(() => reviews.value.length);
  const transitionDuration = 300;
  const slideInterval = ref(null);

  const nextSlide = () => {
    currentSlide.value = (currentSlide.value + 1) % totalSlides.value;
  };

  const prevSlide = () => {
    currentSlide.value =
      (currentSlide.value - 1 + totalSlides.value) % totalSlides.value;
  };

  const trackStyle = computed(() => ({
    transform: `translateX(-${currentSlide.value * 100}%)`,
    transition: `transform ${transitionDuration}ms ease`
  }));

  const startAutoSlide = () => {
    slideInterval.value = setInterval(nextSlide, 10000);
  };

  const stopAutoSlide = () => {
    clearInterval(slideInterval.value);
  };

  onMounted(() => {
    startAutoSlide();
  });

  onBeforeUnmount(() => {
    stopAutoSlide();
  });
</script>

<template>
  <div class="outer-container">
    <div class="carousel-container">
      <div class="carousel-track" :style="trackStyle">
        <div
          class="carousel-slide"
          v-for="(review, index) in reviews"
          :key="index"
          :class="{ active: index === currentSlide }"
        >
          <div class="d-flex justify-space-between">
            <div class="company-logo">
              <img :src="review.companyLogo" alt="Company Logo" />
            </div>
            <div class="d-flex ga-2">
              <button @click="prevSlide" class="arrow-btn">&larr;</button>
              <button @click="nextSlide" class="arrow-btn">&rarr;</button>
            </div>
          </div>
          <div class="review-text">
            {{ review.text }}
          </div>
          <div class="reviewer-details">
            <img
              :src="review.photo"
              alt="Reviewer Photo"
              class="reviewer-photo"
            />
            <div class="reviewer-info">
              <div class="reviewer-name">{{ review.name }}</div>
              <div class="reviewer-designation">{{ review.designation }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
  .outer-container {
    background: rgba(255, 255, 255, 0.42);
    padding: 85px 100px;
    border-radius: 15px;
    border: 3px solid #e5e7ea;
  }

  .carousel-container {
    position: relative;
    width: 100%;
    margin: auto;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 30px;
  }

  .arrow-btn {
    background-color: #fff;
    color: #fc6200;
    border: 1px solid #e8e8ea;
    padding: 10px;
    cursor: pointer;
    border-radius: 100px;
    width: 45px;
    height: 45px;
  }

  .carousel-track {
    display: flex;
    width: 100%;
  }

  .carousel-slide {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 30px;
    min-width: 100%;
  }

  .company-logo img {
    width: 180px;
    height: 72px;
  }

  .review-text {
    color: var(--Black, #000);
    font-family: 'General Sans';
    font-size: 30px;
    font-style: normal;
    font-weight: 400;
    line-height: 45px;
  }

  .reviewer-details {
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .reviewer-photo {
    width: 70px;
    height: 70px;
    border-radius: 100px;
  }

  .reviewer-name {
    color: var(--Black, #000);
    font-family: 'General Sans Medium';
    font-size: 20px;
    font-style: normal;
    font-weight: 600;
    line-height: 32px;
  }

  .reviewer-designation {
    color: var(--Black, rgba(0, 0, 0, 0.7));
    font-family: 'General Sans';
    font-size: 20px;
    font-style: normal;
    font-weight: 400;
    line-height: 32px;
  }

  /* Adjust size for a 1280px screen */
  @media screen and (max-width: 1280px) {
  }

  /* Further adjustments for smaller screens */
  @media screen and (max-width: 768px) {
    .outer-container {
      padding: 50px 20px;
    }
  }

  @media screen and (max-width: 480px) {
  }
</style>
