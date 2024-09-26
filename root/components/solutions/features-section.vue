<script setup>
  import { ref } from 'vue';
  import ReusableFeatureCard from '../../components/reusable-component/reusable-feature-card.vue';

  const cards = ref([
    {
      icon: '/images/solutions/features/cost-optimization.png',
      title: 'Cost Optimization',
      shortDescription:
        'Track your resource usage, network traffic, and system health—our monitoring got your back!',
      description:
        'Track your resource usage, network traffic, and system health—our monitoring got your back! Track your resource usage, network traffic, and system health—our monitoring got your back!'
    },
    {
      icon: '/images/solutions/features/end-to-end-monitoring.png',
      title: 'End to end Monitoring',
      shortDescription:
        'Track your resource usage, network traffic, and system health—our monitoring.',
      description:
        'Track your resource usage, network traffic, and system health—our monitoring. Track your resource usage, network traffic, and system health—our monitoring'
    },
    {
      icon: '/images/solutions/features/integrated-ci-cd.png',
      title: 'Integrated CI/CD',
      shortDescription:
        "Enhance efficiency and reduce downtime with CI/CD's automated integration",
      description:
        "Enhance efficiency and reduce downtime with CI/CD's automated integration. Enhance efficiency and reduce downtime with CI/CD's automated integration"
    },
    {
      icon: '/images/solutions/features/database-management.png',
      title: 'Database Management',
      shortDescription:
        "Take charge of your database with QuickOps' powerful management tools— deploy,",
      description:
        "Take charge of your database with QuickOps' powerful management tools— deploy, Take charge of your database with QuickOps' powerful management tools— deploy,"
    },
    {
      icon: '/images/solutions/features/dynamic-staging.png',
      title: 'Dynamic Staging',
      shortDescription:
        "Elevate your project management with QuickOps' dynamic staging—create",
      description:
        "Elevate your project management with QuickOps' dynamic staging—create. Elevate your project management with QuickOps' dynamic staging—create"
    },
    {
      icon: '/images/solutions/features/integrated-ai.png',
      title: 'Integrated AI',
      shortDescription:
        'Dive into instant, friendly help right from the chat window, and get all your QuickOps',
      description:
        'Dive into instant, friendly help right from the chat window, and get all your QuickOps. Dive into instant, friendly help right from the chat window, and get all your QuickOps'
    },
    {
      icon: '/images/solutions/features/access-control.png',
      title: 'Access Control',
      shortDescription:
        "QuickOps' access control locks down your data and lets you fine-tune who sees",
      description:
        "QuickOps' access control locks down your data and lets you fine-tune who sees. QuickOps' access control locks down your data and lets you fine-tune who sees"
    },
    {
      icon: '/images/solutions/features/intelligent-autoscaling.png',
      title: 'Intelligent Autoscaling',
      shortDescription:
        'Optimizes your resources in real-time, automatically adjusting based on',
      description:
        'Optimizes your resources in real-time, automatically adjusting based on. Optimizes your resources in real-time, automatically adjusting based on'
    },
    {
      icon: '/images/solutions/features/version-management.png',
      title: 'Version Management',
      shortDescription:
        "Effortlessly rewind and restore deployments with QuickOps' version management",
      description:
        "Effortlessly rewind and restore deployments with QuickOps' version management. Effortlessly rewind and restore deployments with QuickOps' version management"
    }
  ]);

  const expandedCardIndex = ref(null);

  const toggleExpand = index => {
    expandedCardIndex.value = expandedCardIndex.value === index ? null : index;
  };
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
            <!-- <transition-group name="fade" tag="div" class="d-flex flex-wrap"> -->
            <ReusableFeatureCard
              v-for="(card, index) in cards"
              :key="index"
              :isExpanded="expandedCardIndex === index"
              @expand="toggleExpand(index)"
              @collapse="toggleExpand(index)"
              :icon="card.icon"
              :title="card.title"
              :description="card.description"
              :shortDescription="card.shortDescription"
            />
            <!-- </transition-group> -->
          </v-row>
        </v-container>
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
    width: 80%;
    gap: 50px;
    padding: 50px 0 100px 0;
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
