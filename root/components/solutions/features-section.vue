<script setup>
  import { ref } from 'vue';
  import ReusableFeatureCard from '../../components/reusable-component/reusable-feature-card.vue';

  const cards = ref([
    {
      icon: '/images/solutions/features/cost-optimization.png',
      title: 'Cost Optimization',
      shortDescription:
        'Optimize costs like a pro with QuickOps!',
      description:
        "Optimize costs like a pro with QuickOps! We’ve made cost-saving a breeze by focusing on two key areas: team optimization and time optimization. By streamlining your team's workflows, you’ll reduce inefficiencies, allowing everyone to work smarter, not harder. And with time optimization, QuickOps ensures that resources are used only when needed, cutting down on wasteful spending. The result? You get the most out of your budget while keeping your operations running smoothly and efficiently. Cost-effective and hassle-free—that’s the QuickOps way!"
    },
    {
      icon: '/images/solutions/features/end-to-end-monitoring.png',
      title: 'End to end Monitoring',
      shortDescription:
        'Dive into the dynamic world of QuickOps monitoring.',
      description:
        "Dive into the dynamic world of QuickOps monitoring, where you get to keep a sharp eye on your Kubernetes deployments like never before! This feature transforms complex data into vibrant, real-time visualizations of CPU, memory, network traffic, and storage stats. With this at your fingertips, you’re not just managing infrastructure—you’re orchestrating a finely-tuned symphony. Spot potential issues before they cause a glitch and ensure everything is running smoothly, all while enjoying an intuitive, engaging, and powerful monitoring experience."
    },
    {
      icon: '/images/solutions/features/integrated-ci-cd.png',
      title: 'Integrated CI/CD',
      shortDescription:
        "Elevate Your CI/CD Experience with QuickOps.",
      description:
        "Elevate Your CI/CD Experience with QuickOps. Eliminate the need for multiple tools and complex configurations with our integrated, intuitive interface. QuickOps allows you to manage your entire CI/CD pipeline in one place, ensuring seamless and error-free code deployments. Focus on innovation while QuickOps handles the automation for you."
    },
    {
      icon: '/images/solutions/features/database-management.png',
      title: 'Database Management',
      shortDescription:
        "QuickOps makes database management a breeze! ",
      description:
        " QuickOps makes database management a breeze! Deploy and configure databases within your Kubernetes environment effortlessly using our intuitive interface.Need a backup? You can create a database dump with just one click. Enjoy seamless deployments and automated backups with minimal complexity, letting you focus more on developing your applications!"
    },
    {
      icon: '/images/solutions/features/dynamic-staging.png',
      title: 'Dynamic Staging',
      shortDescription:
        "QuickOps makes managing your SDLC a breeze! ",
      description:
        "QuickOps makes managing your SDLC a breeze! With just a few clicks, you can effortlessly set up and handle different stages of your development process. Whether you're moving from dev to testing or prepping for final deployment, our easy-to-use interface streamlines the entire journey. But that’s not all—we also offer multi-cluster support for multi-stage environments! Now, you can run different stages in their own clusters, keeping everything organized and efficient. QuickOps takes the hassle out of staging, so you can focus on building awesome projects!"
    },
    {
      icon: '/images/solutions/features/integrated-ai.png',
      title: 'Integrated AI',
      shortDescription:
        'Our AI support is your go-to for all queries.',
      description:
        "Our AI support is your go-to for all queries, providing instant, accurate answers to keep you moving forward. Whether you're troubleshooting, looking for guidance, or need a quick tip, our AI has you covered with the right information at the right time."
    },
    {
      icon: '/images/solutions/features/access-control.png',
      title: 'Access Control',
      shortDescription:
        "In QuickOps, access control implementation involves user management.",
      description:
        "In QuickOps, access control implementation involves user management, where administrators can manage user accounts, assign roles, and adjust permissions to ensure appropriate access. Regular audits should be conducted to review user roles and permissions, making necessary adjustments to reflect changes in responsibilities. Additionally, organizations should define clear access control policies outlining procedures for creating, modifying, and deleting resources, as well as the process for requesting access changes."
    },
    {
      icon: '/images/solutions/features/intelligent-autoscaling.png',
      title: 'Intelligent Autoscaling',
      shortDescription:
        'QuickOps’ autoscaling makes resource management a breeze! ',
      description:
        "QuickOps’ autoscaling makes resource management a breeze! Imagine having a superpower that automatically adjusts your resources based on real-time demand. Whether traffic spikes or dips, autoscaling keeps everything running smoothly, ensuring you’re never wasting resources or scrambling to keep up. It’s like having a smart sidekick that optimizes performance and cuts costs, all while you focus on what you do best. Say goodbye to manual tweaks and hello to a deployment process that practically takes care of itself—QuickOps has your back! "
    },
    {
      icon: '/images/solutions/features/version-management.png',
      title: 'Version Management',
      shortDescription:
        "Never worry about losing track of your app versions again! ",
      description:
        "Never worry about losing track of your app versions again! With QuickOps, you can effortlessly keep tabs on every deployment. Whether you need to roll back to a previous version or compare how different versions perform, QuickOps has you covered. It’s like having a time machine for your deployments—switch between environments with ease, fix issues fast, and always stay in control. QuickOps makes managing your application versions not just simple, but actually fun!"
    }
  ]);

  const expandedCardIndex = ref(null);

  const toggleExpand = index => {
    expandedCardIndex.value = expandedCardIndex.value === index ? null : index;
  };
</script>

<template>
  <div class="d-flex flex-column" style="background-color: #FFF;">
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
